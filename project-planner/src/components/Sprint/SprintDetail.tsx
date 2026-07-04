import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import type { Sprint } from "../../types/types";

interface SprintDetailProps {
  sprint: Sprint | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedFields: {
    name: string;
    startDate: string;
    endDate: string;
    goal: string;
  }) => Promise<void> | void;
}

export function SprintDetail({
  sprint,
  isOpen,
  onClose,
  onSave,
}: SprintDetailProps) {
  const [sprintName, setSprintName] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [sprintGoal, setSprintGoal] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Sync state values when modal receives an active sprint instance
  useEffect(() => {
    if (sprint) {
      setSprintName(sprint.name || "");
      setSprintGoal(sprint.goal || "");

      // Format backend ISO timestamp to matching standard YYYY-MM-DD date inputs
      if (sprint.startDate) {
        setStartDate(new Date(sprint.startDate).toISOString().slice(0, 10));
      }
      if (sprint.endDate) {
        setEndDate(new Date(sprint.endDate).toISOString().slice(0, 10));
      }
    }
  }, [sprint, isOpen]);

  if (!isOpen || !sprint) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!sprintName.trim()) return;

    try {
      setIsSubmitting(true);
      await onSave({
        name: sprintName,
        startDate: new Date(startDate).toISOString(),
        endDate: new Date(endDate).toISOString(),
        goal: sprintGoal,
      });
      onClose();
    } catch (err) {
      console.error("Failed to update sprint details", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[560px] bg-[#1d2125] text-[#deebff] border border-[#2c3136] rounded-lg shadow-2xl p-6 flex flex-col gap-5 select-none"
      >
        {/* Form Input Row: Sprint Name */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#99a0a8]">
            Sprint name <span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            disabled={isSubmitting}
            value={sprintName}
            onChange={(e) => setSprintName(e.target.value)}
            className="w-full bg-[#16181a] border border-[#444c54] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#579dff] transition-colors disabled:opacity-50"
          />
        </div>

        {/* Form Input Row: Start Date (Pure Date Picker) */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#99a0a8]">
            Start date <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            required
            disabled={isSubmitting}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full bg-[#16181a] border border-[#444c54] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#579dff] color-scheme-dark transition-colors disabled:opacity-50 cursor-pointer"
          />
        </div>

        {/* Form Input Row: End Date (Pure Date Picker) */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#99a0a8]">
            End date <span className="text-red-400">*</span>
          </label>
          <input
            type="date"
            required
            disabled={isSubmitting}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full bg-[#16181a] border border-[#444c54] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#579dff] color-scheme-dark transition-colors disabled:opacity-50 cursor-pointer"
          />
        </div>

        {/* Form Input Row: Sprint Goal */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#99a0a8]">
            Sprint goal
          </label>
          <textarea
            rows={4}
            disabled={isSubmitting}
            value={sprintGoal}
            onChange={(e) => setSprintGoal(e.target.value)}
            className="w-full bg-[#16181a] border border-[#444c54] rounded px-3 py-2 text-sm text-white focus:outline-none focus:border-[#579dff] resize-none transition-colors min-h-[100px] disabled:opacity-50"
          />
        </div>

        {/* Bottom Actions Footer */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <button
            type="button"
            disabled={isSubmitting}
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-[#deebff] rounded hover:bg-[#2c3136] transition-colors disabled:opacity-50"
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSubmitting}
            className="px-4 py-2 text-sm font-semibold text-[#16181a] bg-[#579dff] rounded hover:bg-[#77b1ff] transition-colors shadow-sm disabled:opacity-50"
          >
            {isSubmitting ? "Updating..." : "Update"}
          </button>
        </div>
      </form>
    </div>,
    document.body,
  );
}
