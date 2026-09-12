import { useState, useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { ChevronDown, Check, Search, User } from "lucide-react";
import apiClient from "../../services/api";
import type { ProjectMemberDto } from "../../types/types";

interface IssueUserDropdownProps {
  label: "Assignee" | "Reporter";
  selectedUserId: number | null; // 👈 Updated to match numeric type
  selectedUserName?: string | null;
  onUserChange: (userId: number | null, user?: ProjectMemberDto | null) => void;
  allowUnassigned?: boolean;
}

export function IssueUserDropdown({
  label,
  selectedUserId,
  selectedUserName,
  onUserChange,
  allowUnassigned = true,
}: IssueUserDropdownProps) {
  const { projectId } = useParams<{ projectId: string }>();
  const [isOpen, setIsOpen] = useState(false);
  const [members, setMembers] = useState<ProjectMemberDto[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if ((!isOpen && selectedUserId === null) || !projectId) return;
    if (members.length > 0) return;

    const fetchMembers = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.get<ProjectMemberDto[]>(
          `/projects/${projectId}/members`,
        );
        setMembers(response.data);
      } catch (error) {
        console.error(`Failed to load members for ${label} dropdown:`, error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMembers();
  }, [isOpen, members.length, projectId, selectedUserId, label]);

  // Find currently active user selection using userId
  const currentUser = members.find((m) => m.userId === selectedUserId);
  const selectedDisplayName =
    selectedUserId === null
      ? null
      : (currentUser?.username ?? selectedUserName ?? `User #${selectedUserId}`);

  // Filter members based on search query matching username
  const filteredMembers = members.filter((member) =>
    member.username.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div
      className="grid grid-cols-[86px_minmax(0,1fr)] items-center gap-3 text-[#99a0a8] min-h-8"
      ref={dropdownRef}
    >
      <label className="truncate text-[11px] font-semibold uppercase tracking-wide">
        {label}
      </label>

      <div className="relative min-w-0">
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-8 w-full items-center justify-between gap-2 px-2 rounded text-xs text-[#deebff] hover:bg-[#22272b] transition duration-150 focus:outline-none focus:bg-[#22272b]"
        >
          <div className="flex items-center gap-2 truncate">
            {selectedDisplayName ? (
              <>
                <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
                  {selectedDisplayName.substring(0, 2).toUpperCase()}
                </div>
                <span className="truncate">{selectedDisplayName}</span>
              </>
            ) : (
              <>
                <User size={16} className="text-[#99a0a8]" />
                <span className="text-[#99a0a8]">Unassigned</span>
              </>
            )}
          </div>
          <ChevronDown size={14} className="text-[#99a0a8] flex-shrink-0" />
        </button>

        {isOpen && (
          <div className="absolute left-0 mt-1 w-full min-w-[200px] rounded bg-[#1d2125] border border-[#2c3136] shadow-2xl z-50 py-1 flex flex-col max-h-[300px]">
            <div className="p-2 border-b border-[#2c3136] relative sticky top-0 bg-[#1d2125] z-10">
              <Search
                size={14}
                className="absolute left-4 top-4 text-gray-500"
              />
              <input
                type="text"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search people..."
                className="w-full bg-[#16181a] border border-[#444c54] rounded pl-8 pr-3 py-1 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-[#579dff]"
              />
            </div>

            <div className="overflow-y-auto flex-1 custom-scrollbar">
              {isLoading ? (
                <div className="p-3 text-xs text-gray-400 text-center">
                  Loading members...
                </div>
              ) : (
                <>
                  {allowUnassigned && !searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        onUserChange(null, null);
                        setIsOpen(false);
                      }}
                      className="w-full text-left px-3 py-2 text-xs flex items-center justify-between text-[#deebff] hover:bg-[#2c333a] transition-colors border-b border-[#2c3136]/40"
                    >
                      <span className="flex items-center gap-2 font-medium text-[#99a0a8]">
                        <User size={14} /> Unassigned
                      </span>
                      {!selectedUserId && (
                        <Check size={12} className="text-[#579dff]" />
                      )}
                    </button>
                  )}

                  {filteredMembers.length > 0 ? (
                    filteredMembers.map((member) => (
                      <button
                        key={member.userId}
                        type="button"
                        onClick={() => {
                          onUserChange(member.userId, member);
                          setIsOpen(false);
                          setSearchQuery("");
                        }}
                        className="w-full text-left px-3 py-2 text-xs flex items-center justify-between text-[#deebff] hover:bg-[#2c333a] transition-colors"
                      >
                        <span className="flex items-center gap-2 truncate">
                          <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[9px] font-bold text-white flex-shrink-0">
                            {member.username.substring(0, 2).toUpperCase()}
                          </div>
                          <span className="truncate">{member.username}</span>
                        </span>
                        {selectedUserId === member.userId && (
                          <Check
                            size={12}
                            className="text-[#579dff] flex-shrink-0"
                          />
                        )}
                      </button>
                    ))
                  ) : (
                    <div className="p-3 text-xs text-gray-500 text-center">
                      No matches found
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
