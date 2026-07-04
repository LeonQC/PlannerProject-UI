import { useState } from "react";
import type { Issue } from "../../types/types";

interface IssueDescriptionProps {
  issue: Issue;
  onSaveSuccess: (newDescription: string) => void;
}

export function IssueDescription({
  issue,
  onSaveSuccess,
}: IssueDescriptionProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState("");

  const handleStartEdit = () => {
    setEditValue(issue.description || "");
    setIsEditing(true);
  };

  const handleSave = () => {
    onSaveSuccess(editValue);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold uppercase text-[#99a0a8]">
        Description
      </h3>

      {isEditing ? (
        <div className="space-y-2">
          <textarea
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            placeholder="Add a more detailed description..."
            rows={3}
            className="w-full text-sm text-[#deebff] bg-[#1d2125] p-3 rounded border border-[#579dff] outline-none resize-y min-h-[88px] focus:ring-1 focus:ring-[#579dff] transition-all"
            autoFocus
          />

          <div className="flex items-center gap-2 justify-start">
            <button
              onClick={handleSave}
              className="px-3 py-1.5 bg-[#579dff] text-[#16181a] text-xs font-semibold rounded hover:bg-[#77b1ff] transition-colors shadow-sm"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="px-3 py-1.5 text-[#deebff] text-xs font-medium rounded hover:bg-[#2c3136] transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div onClick={handleStartEdit} className="cursor-pointer group">
          {issue.description ? (
            <div className="text-sm text-[#deebff] bg-[#1d2125] p-3 rounded border border-[#2c3136] group-hover:bg-[#22272b] group-hover:border-[#444c54] min-h-[72px] whitespace-pre-wrap transition-all duration-150">
              {issue.description}
            </div>
          ) : (
            <p className="text-sm text-[#99a0a8] italic bg-[#1d2125] p-3 rounded border border-transparent group-hover:bg-[#22272b] group-hover:border-[#2c3136] group-hover:text-[#deebff] transition-all duration-150">
              Add a description...
            </p>
          )}
        </div>
      )}
    </div>
  );
}
