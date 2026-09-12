import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { STATUS, type Issue } from "../../types/types";

export function DraggableIssue({
  issue,
  onClick,
}: {
  issue: Issue;
  onClick: () => void;
}) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: issue.id });

  const status = STATUS[issue.status];

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.4 : 1,
    zIndex: isDragging ? 999 : undefined,
    position: isDragging ? ("relative" as const) : undefined,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="px-4 py-2 text-sm text-white bg-[#1d2125] border-b border-[#2c3136] hover:bg-[#252a30] cursor-pointer flex justify-between"
    >
      <span className="truncate">{issue.title}</span>

      <span
        className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase ${status.color}`}
      >
        {status.label}
      </span>
    </div>
  );
}
