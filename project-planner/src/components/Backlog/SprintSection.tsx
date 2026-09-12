import { ChevronDown, ChevronRight, Plus } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import apiClient from "../../services/api";
import type { Sprint } from "../../types/types";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { useDroppable } from "@dnd-kit/core";
import { DraggableIssue } from "./DraggableIssue";

const sprintStatusToIssueStatus = {
  0: "TO_DO",
  1: "IN_PROGRESS",
  2: "DONE",
} as const;

type SprintStatusKey = keyof typeof sprintStatusToIssueStatus;

export function SprintSection({
  title,
  sprint,
  sprintStatus,
  projectId,
  showStartButton = false,
  showEditButton = false,
  onStart,
  onEditSprint,
  headerAction,
  onUpdate,
  onIssueClick,
}: {
  title: string;
  sprint: Sprint | null;
  sprintStatus: number;
  projectId: number;
  showStartButton?: boolean;
  showEditButton?: boolean;
  onStart?: () => void;
  onEditSprint?: () => void;
  headerAction?: React.ReactNode;
  onUpdate?: (sprint: Sprint) => void;
  onIssueClick?: (issue: any) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [newIssueTitle, setNewIssueTitle] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  const { setNodeRef: setDroppableRef } = useDroppable({
    id: `sprint-${sprint?.id}`,
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsCreating(false);
    };
    if (isCreating) window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isCreating]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setIsCreating(false);
      }
    };
    if (isCreating) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isCreating]);

  const handleSubmit = async () => {
    if (newIssueTitle.trim() && sprint) {
      const newIssue = {
        projectId: projectId,
        title: newIssueTitle,
        description: "",
        status: sprintStatusToIssueStatus[sprintStatus as SprintStatusKey],
        priority: 1,
        sprintId: sprint.id,
        assigneeId: null,
        reporterId: null,
        storyPoints: 0,
        originalEstimateMinutes: 0,
      };

      try {
        await apiClient.post("/issues", newIssue);
        setNewIssueTitle("");
        setIsCreating(false);

        const response = await apiClient.get<Sprint>(`/sprints/${sprint.id}`);

        onUpdate?.(response.data);
      } catch (err) {
        console.error("Failed to create issue", err);
      }
    }
  };

  return (
    <div
      ref={containerRef}
      className="border border-[#2c3136] bg-[#1d2125] rounded-lg overflow-hidden"
    >
      <div className="p-3 bg-[#16181a] border-b border-[#2c3136] flex items-center justify-between">
        <div
          className="flex items-center cursor-pointer flex-1"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
          <span className="ml-2 font-semibold text-sm text-white">{title}</span>
        </div>

        <div className="flex items-center gap-2">
          {" "}
          {/* 3. Reduced gap slightly to fit actions nicely */}
          {headerAction}
          {showStartButton && (
            <button
              onClick={onStart}
              className="text-xs bg-[#2c3136] hover:bg-[#3b4248] text-[#deebff] px-3 py-1 rounded border border-[#444c54] transition"
            >
              Start Sprint
            </button>
          )}
          {/* 4. Added "Edit Sprint" button right of the Start button controls container context */}
          {showEditButton && (
            <button
              onClick={onEditSprint}
              className="text-xs bg-[#2c3136] hover:bg-[#3b4248] text-[#deebff] px-3 py-1 rounded border border-[#444c54] transition"
            >
              Edit Sprint
            </button>
          )}
        </div>
      </div>

      {/* CONTENT */}
      {isOpen && (
        <>
          <div
            ref={setDroppableRef}
            className={`divide-y divide-[#2c3136]/60 ${
              !sprint?.issues?.length ? "min-h-[48px]" : ""
            }`}
          >
            {sprint?.issues?.length ? (
              <SortableContext
                items={sprint.issues.map((i) => i.id)}
                strategy={verticalListSortingStrategy}
              >
                {sprint.issues.map((issue) => (
                  <DraggableIssue
                    key={issue.id}
                    issue={issue}
                    onClick={() => onIssueClick?.(issue)}
                  />
                ))}
              </SortableContext>
            ) : (
              <div className="p-4 text-xs text-slate-500 italic">
                Create or drag work items here.
              </div>
            )}
          </div>

          {/* CREATE ISSUE */}
          {isCreating ? (
            <div className="p-3 bg-[#16181a] border-t border-[#2c3136] flex gap-2">
              <input
                autoFocus
                value={newIssueTitle}
                onChange={(e) => setNewIssueTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="Enter issue title..."
                className="flex-grow bg-[#1d2125] border border-[#444c54] rounded px-3 py-1.5 text-sm text-white focus:outline-none focus:border-[#579dff]"
              />
              <button
                onClick={handleSubmit}
                className="text-xs bg-[#2c3136] hover:bg-[#3b4248] text-[#deebff] px-3 py-1 rounded border border-[#444c54] transition"
              >
                Create
              </button>
            </div>
          ) : (
            <button
              onClick={() => setIsCreating(true)}
              className="w-full text-left p-3 bg-[#16181a] border-t border-[#2c3136] text-sm text-white hover:bg-[#252a30] transition-colors flex items-center gap-2"
            >
              <Plus size={16} />
              Create
            </button>
          )}
        </>
      )}
    </div>
  );
}
