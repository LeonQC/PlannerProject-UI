import { useEffect, useState, useMemo } from "react";
import apiClient from "../../services/api";
import { useAuth } from "../../context/AuthContext";

import { IssueHistory, HistoryRow } from "./IssueHistory";
import type {
  IssueComment,
  IssueHistoryEntry,
  UnifiedTimelineItem,
} from "../../types/types";
import { CommentRow, getCommentId, IssueComments } from "./IssueComment";

interface IssueActivityProps {
  issueId: number;
}

export function IssueActivity({ issueId }: IssueActivityProps) {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState("Comments");

  const [comments, setComments] = useState<IssueComment[]>([]);
  const [historyEntries, setHistoryEntries] = useState<IssueHistoryEntry[]>([]);
  const [commentBody, setCommentBody] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryLoading, setIsHistoryLoading] = useState(false);
  const [isPosting, setIsPosting] = useState(false);

  const tabs = ["All", "Comments", "History", "Work log"];

  useEffect(() => {
    const fetchComments = async () => {
      setIsLoading(true);
      try {
        const { data } = await apiClient.get<IssueComment[]>(
          `/comments/issue/${issueId}`,
        );
        setComments(data ?? []);
      } catch (error) {
        console.error("Failed to load issue comments:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchComments();
  }, [issueId]);

  useEffect(() => {
    const fetchHistory = async () => {
      setIsHistoryLoading(true);
      try {
        const { data } = await apiClient.get<IssueHistoryEntry[]>(
          `/history/issue/${issueId}`,
        );
        setHistoryEntries(data ?? []);
      } catch (error) {
        console.error("Failed to load issue history:", error);
      } finally {
        setIsHistoryLoading(false);
      }
    };
    fetchHistory();
  }, [issueId]);

  const handlePostComment = async () => {
    const trimmedBody = commentBody.trim();
    if (!trimmedBody || !user?.id || isPosting) return;

    const optimisticComment: IssueComment = {
      id: Date.now() * -1,
      authorId: user.id,
      body: trimmedBody,
      createdAt: new Date().toISOString(),
      author: { id: user.id, username: user.username },
    };

    setComments((current) => [optimisticComment, ...current]);
    setCommentBody("");
    setIsPosting(true);

    try {
      const { data } = await apiClient.post<IssueComment>(
        `/comments/issue/${issueId}`,
        {
          authorId: user.id,
          body: trimmedBody,
        },
      );
      setComments((current) =>
        current.map((c) => (c.id === optimisticComment.id ? data : c)),
      );
    } catch (error) {
      setComments((current) =>
        current.filter((c) => c.id !== optimisticComment.id),
      );
      setCommentBody(trimmedBody);
    } finally {
      setIsPosting(false);
    }
  };

  const unifiedTimeline = useMemo(() => {
    const items: UnifiedTimelineItem[] = [];

    comments.forEach((c, idx) => {
      items.push({
        id: `comment-${getCommentId(c, idx)}`,
        type: "comment",
        timestamp: c.createdAt ?? c.updatedAt ?? new Date().toISOString(),
        rawItem: c,
      });
    });

    historyEntries.forEach((h) => {
      items.push({
        id: `history-${h.id}`,
        type: "history",
        timestamp: h.changedAt,
        rawItem: h,
      });
    });

    return items.sort(
      (a, b) =>
        new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime(),
    );
  }, [comments, historyEntries]);

  return (
    <div className="space-y-4 pt-2">
      <div className="flex items-center justify-between border-b border-[#2c3136]/40 pb-2">
        <h3 className="text-xs font-semibold uppercase text-[#99a0a8] tracking-wider">
          Activity Stream
        </h3>

        <div className="flex bg-[#1d2125] p-0.5 rounded border border-[#2c3136]">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 text-xs font-medium rounded transition-all duration-150 ${
                activeTab === tab
                  ? "bg-[#16181a] text-[#579dff] border border-[#2c3136] shadow-sm"
                  : "text-[#99a0a8] hover:text-[#deebff]"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === "All" && (
        <div className="space-y-4">
          <IssueComments
            comments={[]}
            commentBody={commentBody}
            setCommentBody={setCommentBody}
            onPostComment={handlePostComment}
            isPosting={isPosting}
            isLoading={false}
            currentUser={user}
            hideList
          />
          {unifiedTimeline.map((item) =>
            item.type === "comment" ? (
              <CommentRow
                key={item.id}
                comment={item.rawItem as IssueComment}
                currentUser={user}
              />
            ) : (
              <HistoryRow
                key={item.id}
                entry={item.rawItem as IssueHistoryEntry}
              />
            ),
          )}
        </div>
      )}

      {activeTab === "Comments" && (
        <IssueComments
          comments={comments}
          commentBody={commentBody}
          setCommentBody={setCommentBody}
          onPostComment={handlePostComment}
          isPosting={isPosting}
          isLoading={isLoading}
          currentUser={user}
        />
      )}

      {activeTab === "History" && (
        <IssueHistory
          historyEntries={historyEntries}
          isLoading={isHistoryLoading}
        />
      )}

      {activeTab === "Work log" && (
        <div className="text-xs text-[#8993a4] py-6 text-center border border-dashed border-[#2c3136] rounded-md bg-[#16181a]/20">
          No work logs recorded for this issue.
        </div>
      )}
    </div>
  );
}
