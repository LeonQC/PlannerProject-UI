import { useState, type ReactNode } from "react";
import { Calendar, Tag, ChevronDown } from "lucide-react";
import { type Issue, type PriorityKey } from "../../types/types";
import { IssueUserDropdown } from "./IssueUserDropdown";
import { PriorityDropdown } from "./IssuePriorityDropdown";
import { ParentIssueDropdown } from "./IssueParentDropdown";

interface IssueDetailsSidebarProps {
  issue: Issue;
  onUpdate?: (updates: Partial<Issue>) => void;
}

export function IssueDetailsSidebar({
  issue,
  onUpdate,
}: IssueDetailsSidebarProps) {
  const [isDevOpen, setIsDevOpen] = useState(true);

  const getUserId = (user: Issue["assignee"]) =>
    user?.id ?? user?.userId ?? null;
  const getUserName = (user: Issue["assignee"]) =>
    user?.name ?? user?.username ?? null;

  const priorityKey: PriorityKey =
    typeof issue.priority === "string"
      ? (issue.priority as PriorityKey)
      : "LOW";

  const handleDevAction = (_actionName: string) => undefined;

  const formatDateInputValue = (value?: string | null) => {
    if (!value) return undefined;

    const date = new Date(value);
    return Number.isNaN(date.getTime())
      ? undefined
      : date.toISOString().slice(0, 10);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-xs font-semibold uppercase text-[#99a0a8]">
        <span>Details</span>
      </div>

      <div className="space-y-1.5 text-xs">
        <IssueUserDropdown
          label="Assignee"
          selectedUserId={issue.assigneeId ?? getUserId(issue.assignee)}
          selectedUserName={getUserName(issue.assignee)}
          onUserChange={(id, user) =>
            onUpdate?.({
              assigneeId: id,
              assignee: user
                ? { id: user.userId, userId: user.userId, name: user.username }
                : null,
            })
          }
        />

        <PriorityDropdown
          label="Priority"
          selectedPriority={priorityKey}
          onPriorityChange={(priority) => onUpdate?.({ priority })}
        />

        <ParentIssueDropdown
          label="Parent"
          issueId={issue.id}
          selectedParentIssueId={issue.parentIssueId ?? null}
          onParentIssueChange={(parentIssueId) => onUpdate?.({ parentIssueId })}
        />

        <DetailRow
          label="Labels"
          value="None"
          icon={<Tag size={14} />}
          onClick={() => undefined}
        />

        <EditableDateRow
          label="Start date"
          value={formatDateInputValue(issue.startDate)}
          icon={<Calendar size={14} />}
          onSave={(date) => onUpdate?.({ startDate: date })}
        />

        <EditableDateRow
          label="Due date"
          value={formatDateInputValue(issue.dueDate)}
          icon={<Calendar size={14} />}
          onSave={(date) => onUpdate?.({ dueDate: date })}
        />

        <IssueUserDropdown
          label="Reporter"
          selectedUserId={issue.reporterId ?? getUserId(issue.reporter)}
          selectedUserName={getUserName(issue.reporter)}
          onUserChange={(id, user) =>
            onUpdate?.({
              reporterId: id,
              reporter: user
                ? { id: user.userId, userId: user.userId, name: user.username }
                : null,
            })
          }
        />
      </div>

      <div className="w-full rounded border border-[#2c3136] bg-[#16181a]">
        <button
          onClick={() => setIsDevOpen(!isDevOpen)}
          className="flex w-full items-center justify-between px-3 py-2 hover:bg-[#1d2125] transition-colors rounded-t"
        >
          <span className="text-xs font-semibold uppercase text-[#99a0a8]">
            Development
          </span>
          <ChevronDown
            size={16}
            className={`transition-transform duration-200 ${
              isDevOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isDevOpen && (
          <div className="px-2 pb-2 space-y-1">
            {[
              "Connect development tools",
              "Open in coding tool",
              "Create branch",
              "Create commit",
            ].map((item) => (
              <button
                key={item}
                onClick={() => handleDevAction(item)}
                className="w-full text-left px-3 py-1.5 rounded text-xs text-[#99a0a8] hover:bg-[#22272b] hover:text-white transition-colors"
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface DetailRowProps {
  label: string;
  value: string;
  icon: ReactNode;
  onClick?: () => void;
}

function DetailRow({ label, value, icon, onClick }: DetailRowProps) {
  return (
    <div className="grid grid-cols-[86px_minmax(0,1fr)] items-center gap-3 text-[#99a0a8] min-h-8">
      <span className="truncate text-[11px] font-semibold uppercase tracking-wide">
        {label}
      </span>
      <div
        onClick={onClick}
        className="flex h-8 w-full items-center gap-2 text-[#deebff] hover:bg-[#22272b] px-2 rounded cursor-pointer transition-colors"
      >
        <span className="shrink-0">{icon}</span>
        <span className="truncate">{value}</span>
      </div>
    </div>
  );
}

interface EditableDateRowProps {
  label: string;
  value?: string;
  icon: ReactNode;
  onSave?: (date: string) => void;
}

function EditableDateRow({ label, value, icon, onSave }: EditableDateRowProps) {
  const [isEditing, setIsEditing] = useState(false);

  if (isEditing) {
    return (
      <div className="grid grid-cols-[86px_minmax(0,1fr)] items-center gap-3 text-[#99a0a8] min-h-8">
        <span className="truncate text-[11px] font-semibold uppercase tracking-wide">
          {label}
        </span>
        <input
          type="date"
          autoFocus
          style={{ colorScheme: "dark" }}
          defaultValue={value && value !== "None" ? value : ""}
          className="h-8 w-full bg-[#1d2125] text-[#deebff] border border-[#579dff] rounded px-2 text-xs outline-none focus:ring-1 focus:ring-[#579dff] transition-all"
          onBlur={() => setIsEditing(false)}
          onChange={(e) => {
            onSave?.(e.target.value);
            setIsEditing(false);
          }}
        />
      </div>
    );
  }

  return (
    <DetailRow
      label={label}
      value={value || "None"}
      icon={icon}
      onClick={() => setIsEditing(true)}
    />
  );
}
