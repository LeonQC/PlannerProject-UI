import { Send, MessageSquare } from "lucide-react";
import { formatActivityDate, type IssueComment } from "../../types/types";
import type { UserResponseDto } from "../../types/user";

interface IssueCommentsProps {
  comments: IssueComment[];
  commentBody: string;
  setCommentBody: (value: string) => void;
  onPostComment: () => void;
  isPosting: boolean;
  isLoading: boolean;
  currentUser: UserResponseDto | null;
  hideComposer?: boolean;
  hideList?: boolean;
}

export const getCommentId = (comment: IssueComment, fallback: number) =>
  comment.id ?? comment.commentId ?? fallback;

export const getAuthorName = (
  comment: IssueComment,
  currentUsername?: string,
) =>
  comment.author?.username ??
  comment.author?.name ??
  comment.authorName ??
  comment.username ??
  (comment.authorId
    ? `User #${comment.authorId}`
    : (currentUsername ?? "User"));

export function CommentRow({
  comment,
  currentUser,
}: {
  comment: IssueComment;
  currentUser: UserResponseDto | null;
}) {
  const authorName = getAuthorName(comment, currentUser?.username);
  return (
    <div className="flex gap-3 items-start group animation-fade-in">
      <div className="w-7 h-7 rounded-full bg-[#2c3136] border border-[#444c54] flex items-center justify-center text-[#deebff] text-xs font-semibold shrink-0 select-none">
        {authorName.slice(0, 1).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-[#deebff] flex items-center gap-1">
            <MessageSquare size={11} className="text-gray-500" /> {authorName}
          </span>
          <span className="text-[10px] text-[#8993a4]">
            {formatActivityDate(comment.createdAt ?? comment.updatedAt)}
          </span>
        </div>
        <div className="mt-1 whitespace-pre-wrap rounded bg-[#1d2125] border border-[#2c3136] px-3 py-2 text-sm text-[#deebff] shadow-sm">
          {comment.body}
        </div>
      </div>
    </div>
  );
}

export function IssueComments({
  comments,
  commentBody,
  setCommentBody,
  onPostComment,
  isPosting,
  isLoading,
  currentUser,
  hideComposer = false,
  hideList = false,
}: IssueCommentsProps) {
  return (
    <div className="space-y-4">
      {!hideComposer && (
        <div className="flex gap-3 items-start bg-[#16181a]/30 p-3 rounded-lg border border-[#2c3136]/40">
          <div className="w-7 h-7 rounded-full bg-[#243854] border border-[#444c54] flex items-center justify-center text-[#579dff] text-xs font-bold shrink-0 select-none">
            {(currentUser?.username ?? "U").slice(0, 1).toUpperCase()}
          </div>

          <div className="flex-1">
            <div className="w-full bg-[#16181a] border border-[#2c3136] rounded p-2.5 focus-within:border-[#579dff] focus-within:ring-1 focus-within:ring-[#579dff]/30 transition-all">
              <textarea
                value={commentBody}
                onChange={(e) => setCommentBody(e.target.value)}
                placeholder={
                  currentUser?.id
                    ? "Add a comment..."
                    : "Sign in to join the discussion..."
                }
                rows={2}
                disabled={!currentUser?.id || isPosting}
                className="w-full bg-transparent text-sm text-[#deebff] placeholder-[#8993a4] resize-none outline-none disabled:cursor-not-allowed disabled:opacity-60"
              />

              <div className="flex justify-end pt-2 border-t border-[#2c3136]/40 mt-2">
                <button
                  type="button"
                  onClick={onPostComment}
                  disabled={
                    !commentBody.trim() || !currentUser?.id || isPosting
                  }
                  className="inline-flex items-center gap-1.5 rounded bg-[#579dff] px-3 py-1 text-xs font-semibold text-[#16181a] hover:bg-[#77b1ff] transition disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <Send size={12} />
                  {isPosting ? "Posting..." : "Comment"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {!hideList && (
        <div className="space-y-4">
          {isLoading ? (
            <div className="text-xs text-[#8993a4] py-2 pl-1 animate-pulse">
              Loading comments...
            </div>
          ) : comments.length > 0 ? (
            comments.map((comment, idx) => (
              <CommentRow
                key={getCommentId(comment, idx)}
                comment={comment}
                currentUser={currentUser}
              />
            ))
          ) : (
            <div className="text-xs text-[#8993a4] py-6 text-center border border-dashed border-[#2c3136] rounded-md bg-[#16181a]/20">
              No comments recorded for this issue.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
