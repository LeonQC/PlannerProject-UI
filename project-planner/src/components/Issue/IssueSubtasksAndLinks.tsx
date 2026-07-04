import { Plus } from "lucide-react";

export function IssueSubtasksAndLinks() {
  return (
    <div className="space-y-6 pt-2">
      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-[#deebff]">Subtasks</h3>
        <button className="flex items-center gap-2 text-xs font-medium text-[#99a0a8] hover:bg-[#22272b] hover:text-[#deebff] px-2 py-1.5 rounded transition-colors w-max">
          <Plus size={14} />
          <span>Add subtask</span>
        </button>
      </div>

      <div className="space-y-2">
        <h3 className="text-sm font-semibold text-[#deebff]">
          Linked work items
        </h3>
        <button className="flex items-center gap-2 text-xs font-medium text-[#99a0a8] hover:bg-[#22272b] hover:text-[#deebff] px-2 py-1.5 rounded transition-colors w-max">
          <Plus size={14} />
          <span>Add linked work item</span>
        </button>
      </div>
    </div>
  );
}
