import type { Issue, StatusKey } from "../../types/types";
import IssueCard from "./IssueCard";
import { useDroppable } from "@dnd-kit/core";
import { Plus, MoreHorizontal } from "lucide-react";
import { STATUS } from "../../types/types";

interface KanbanColumnProps {
  title: string;
  status: StatusKey;
  issues: Issue[];
  onIssueClick: (task: Issue) => void;
  selectedIssueId?: number;
}

export default function KanbanColumn({
  title,
  status,
  issues,
  onIssueClick,
  selectedIssueId,
}: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id: status });

  const statusMeta = STATUS[status];

  return (
    /* 👈 Changed 'flex-1 h-full' to 'h-fit' to size dynamically to elements */
    <div className="min-w-[240px] max-w-[320px] flex flex-col bg-[#1a1d20] rounded border border-[#2c3136] h-fit transition-all duration-200">
      <div className="px-2.5 py-2 flex items-center justify-between group select-none border-b border-[#2c3136]/60">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold text-[#99a0a8] uppercase tracking-wider">
            {title || statusMeta.label}
          </h2>

          <span className="bg-[#22252a] text-[#c1c7d0] text-[10px] px-1.5 py-0.5 rounded-full font-bold">
            {issues.length}
          </span>
        </div>

        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1 hover:bg-[#2c3136] rounded text-[#99a0a8]">
            <Plus size={14} />
          </button>
          <button className="p-1 hover:bg-[#2c3136] rounded text-[#99a0a8]">
            <MoreHorizontal size={14} />
          </button>
        </div>
      </div>

      <div
        ref={setNodeRef}
        /* 👈 Removed 'flex-1' and let padding & spacing handle content bounds */
        className="p-2 space-y-2 min-h-[60px]"
      >
        {issues.map((issue) => (
          <IssueCard
            key={issue.id}
            issue={issue}
            onClick={() => onIssueClick(issue)}
            isSelected={selectedIssueId === issue.id}
          />
        ))}

        <button className="w-full py-1.5 flex items-center gap-2 text-[#99a0a8] hover:text-[#deebff] hover:bg-[#2c3136] rounded px-2 transition-colors text-xs group select-none">
          {/* <Plus
            size={14}
            className="group-hover:scale-110 transition-transform"
          />
          <span>Create issue</span> */}
        </button>
      </div>
    </div>
  );
}
