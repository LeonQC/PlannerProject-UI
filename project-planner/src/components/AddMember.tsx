import { useState } from "react";
import { createPortal } from "react-dom";
import apiClient from "../services/api";
import type { ProjectResponseDto } from "../types/project";

interface AddMembersModalProps {
  project: ProjectResponseDto | null;
  isOpen: boolean;
  onClose: () => void;
}

export function AddMember({ project, isOpen, onClose }: AddMembersModalProps) {
  const [inputValue, setInputValue] = useState("");
  const [role, setRole] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen || !project) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    try {
      setIsSubmitting(true);

      const userResponse = await apiClient.get(
        `/users/username/${inputValue.trim()}`,
      );

      console.log("User response:", userResponse.data);
      const userId = userResponse.data.id;

      await apiClient.post(`/projects/${project.id}/members`, {
        userId,
        role: Number(role),
      });

      onClose();
      setInputValue("");
    } catch (err) {
      console.error("Failed to add member:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/60 backdrop-blur-xs p-4 select-none"
      onClick={onClose}
    >
      <form
        onSubmit={handleSubmit}
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[440px] bg-[#1d2125] text-[#deebff] border border-[#2c3136] rounded-lg shadow-2xl p-6 flex flex-col gap-4"
      >
        {/* Header Block Section */}
        <div className="flex items-start justify-between">
          <h2 className="text-xl font-medium text-[#deebff] pr-4 leading-snug">
            Add people to {project.name}
          </h2>
          <div className="flex items-center gap-2 text-gray-400">
            <button
              type="button"
              className="hover:text-white p-0.5 rounded transition"
            ></button>
          </div>
        </div>

        {/* Dynamic Inputs: Name or Email addresses */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#99a0a8]">
            Username<span className="text-red-400">*</span>
          </label>
          <input
            type="text"
            required
            disabled={isSubmitting}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full bg-[#16181a] border border-[#444c54] rounded px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#579dff]/30 focus:border-[#579dff] transition"
          />
        </div>

        {/* Third Party OAuth Integrations Grid */}
        <div className="flex flex-col gap-2">
          <span className="text-xs font-semibold text-[#99a0a8]">
            or add from
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] rounded py-1.5 px-2 text-xs font-medium flex items-center justify-center gap-1.5 transition text-white"
            >
              <GoogleIcon /> Google
            </button>
          </div>
        </div>

        {/* Custom Input Layout Frame: Role Select element */}
        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[#99a0a8]">
            Role <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <select
              value={role}
              disabled={isSubmitting}
              onChange={(e) => setRole(Number(e.target.value))}
              className="w-full bg-[#16181a] border border-[#444c54] rounded px-3 py-2 pr-8 text-sm text-white appearance-none focus:outline-none focus:border-[#579dff] transition cursor-pointer"
            >
              <option value={0}>Viewer</option>
              <option value={1}>Contributor</option>
              <option value={2}>Manager</option>
            </select>
            <div className="absolute inset-y-0 right-3 flex items-center pointer-events-none text-gray-400 text-xs">
              ▼
            </div>
          </div>
        </div>

        {/* Actions Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-[#2c3136]/50">
          <button
            type="button"
            className="flex items-center gap-1 text-sm font-medium text-[#579dff] hover:underline"
            onClick={() => navigator.clipboard.writeText(window.location.href)}
          >
            <span className="text-xs">🔗</span> Copy link
          </button>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onClose}
              className="px-3 py-1.5 text-sm font-medium text-[#deebff] rounded hover:bg-[#2c3136] transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-4 py-1.5 text-sm font-semibold text-[#16181a] bg-[#579dff] rounded hover:bg-[#77b1ff] transition shadow-sm disabled:opacity-50"
            >
              {isSubmitting ? "Adding..." : "Add"}
            </button>
          </div>
        </div>
      </form>
    </div>,
    document.body,
  );
}

function GoogleIcon() {
  return (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24">
      <path
        fill="#EA4335"
        d="M12 5.04c1.66 0 3.2.57 4.38 1.69l3.27-3.27C17.68 1.54 14.98 1 12 1 7.35 1 3.37 3.65 1.39 7.56l3.85 2.99c.96-2.87 3.66-4.51 6.76-4.51z"
      />
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.81-.07-1.59-.2-2.36H12v4.51h6.46c-.29 1.48-1.14 2.73-2.4 3.58l3.73 2.89c2.18-2.01 3.7-4.99 3.7-8.62z"
      />
      <path
        fill="#FBBC05"
        d="M5.24 14.55c-.25-.76-.39-1.57-.39-2.41s.14-1.65.39-2.41L1.39 6.74C.5 8.52 0 10.51 0 12s.5 3.48 1.39 5.26l3.85-2.71z"
      />
      <path
        fill="#34A853"
        d="M12 23c3.24 0 5.97-1.07 7.96-2.91l-3.73-2.89c-1.04.7-2.37 1.12-4.23 1.12-3.11 0-5.8-1.64-6.76-4.51l-3.85 2.99C3.37 20.35 7.35 23 12 23z"
      />
    </svg>
  );
}
