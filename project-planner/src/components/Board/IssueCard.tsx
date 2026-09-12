import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical } from "lucide-react";
import type { Issue } from "../../types/types";
import {
  PRIORITY,
  priorityFromValue,
  type PriorityKey,
} from "../../types/types";

interface IssueCardProps {
  issue: Issue;
  onClick: () => void;
  isSelected: boolean;
}

export default function IssueCard({
  issue,
  onClick,
  isSelected,
}: IssueCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: issue.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 100 : undefined,
  };

  const priorityKey: PriorityKey =
    typeof issue.priority === "number"
      ? (priorityFromValue[
          issue.priority as keyof typeof priorityFromValue
        ] as PriorityKey)
      : (issue.priority as PriorityKey);

  const priority = PRIORITY[priorityKey];

  const assigneeInitial =
    issue.assignee?.name?.trim()?.charAt(0)?.toUpperCase() ??
    issue.assignee?.username?.trim()?.charAt(0)?.toUpperCase() ??
    "?";

  return (
    <div
      ref={setNodeRef}
      style={style}
      onClick={onClick}
      className={`group bg-[#22252a] p-2.5 rounded border transition-all shadow-sm touch-none ${
        isSelected
          ? "border-[#579dff] ring-1 ring-[#579dff]"
          : "border-[#2c3136] hover:border-[#579dff] cursor-pointer"
      }`}
    >
      <div className="flex items-center gap-1.5">
        <div
          {...attributes}
          {...listeners}
          onClick={(e) => e.stopPropagation()}
          className="cursor-grab active:cursor-grabbing p-0.5 hover:bg-[#2c3136] rounded text-[#99a0a8] hover:text-white transition-colors"
        >
          <GripVertical size={14} />
        </div>

        <span className="text-[10px] font-bold text-[#99a0a8] uppercase tracking-wider select-none">
          {issue.key}
        </span>
      </div>

      <h3 className="mt-1 text-sm font-medium leading-snug text-[#deebff] group-hover:text-white transition-colors">
        {issue.title}
      </h3>

      <div className="flex justify-between items-center mt-2">
        <div
          className={`text-[10px] uppercase px-1.5 py-0.5 rounded font-bold tracking-wide select-none ${
            priority.colorClass
          }`}
        >
          {priority.label}
        </div>

        <div
          className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[9px] font-bold text-white shadow select-none"
          title={issue.assignee?.name ?? issue.assignee?.username ?? "Unassigned"}
        >
          {assigneeInitial}
        </div>
      </div>
    </div>
  );
}
