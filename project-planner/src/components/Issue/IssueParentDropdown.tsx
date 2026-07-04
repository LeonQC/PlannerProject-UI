import { Layers, ChevronDown, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { useParams } from "react-router-dom";
import apiClient from "../../services/api";
import type { Issue, Sprint } from "../../types/types";

interface ParentIssueDropdownProps {
  label: string;
  issueId: number;
  selectedParentIssueId: number | null;
  onParentIssueChange: (parentIssueId: number | null) => void;
}

export function ParentIssueDropdown({
  label,
  issueId,
  selectedParentIssueId,
  onParentIssueChange,
}: ParentIssueDropdownProps) {
  const { projectId } = useParams<{ projectId: string }>();
  const [isOpen, setIsOpen] = useState(false);
  const [issues, setIssues] = useState<Issue[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
    if ((!isOpen && selectedParentIssueId === null) || !projectId) return;
    if (issues.length > 0) return;

    const fetchProjectIssues = async () => {
      setIsLoading(true);
      try {
        const response = await apiClient.get<Sprint[]>(
          `/sprints/project/${projectId}`,
        );

        const issueMap = new Map<number, Issue>();

        response.data.forEach((sprint: any) => {
          (sprint.issues ?? []).forEach((rawIssue: any) => {
            const normalizedIssue = {
              ...rawIssue,
              id: rawIssue.id ?? rawIssue.Id,
              key: rawIssue.key ?? rawIssue.issueKey ?? rawIssue.IssueKey,
              title: rawIssue.title ?? rawIssue.Title,
              parentIssueId:
                rawIssue.parentIssueId ?? rawIssue.ParentIssueId ?? null,
            } as Issue;

            if (normalizedIssue.id !== issueId) {
              issueMap.set(normalizedIssue.id, normalizedIssue);
            }
          });
        });

        setIssues(Array.from(issueMap.values()));
      } catch (error) {
        console.error("Failed to load parent issue options:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProjectIssues();
  }, [isOpen, issueId, issues.length, projectId, selectedParentIssueId]);

  const selectedIssue = issues.find(
    (issueOption) => issueOption.id === selectedParentIssueId,
  );
  const selectedLabel = selectedIssue
    ? `${selectedIssue.key} ${selectedIssue.title}`
    : selectedParentIssueId
      ? `Issue #${selectedParentIssueId}`
      : "None";

  return (
    <div
      className="grid grid-cols-[86px_minmax(0,1fr)] items-center gap-3 text-[#99a0a8] min-h-8"
      ref={dropdownRef}
    >
      <span className="truncate text-[11px] font-semibold uppercase tracking-wide">
        {label}
      </span>

      <div className="relative min-w-0">
        <button
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          className="flex h-8 w-full items-center justify-between gap-2 text-[#deebff] hover:bg-[#22272b] px-2 rounded cursor-pointer transition-colors"
        >
          <span className="flex min-w-0 items-center gap-2">
            <Layers size={14} className="shrink-0 text-[#99a0a8]" />
            <span className="truncate">{selectedLabel}</span>
          </span>
          <ChevronDown
            size={14}
            className={`shrink-0 text-[#99a0a8] transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full z-50 mt-1 w-full min-w-[220px] rounded bg-[#1d2125] border border-[#2c3136] shadow-2xl py-1 max-h-[280px] overflow-y-auto">
            <button
              type="button"
              onClick={() => {
                onParentIssueChange(null);
                setIsOpen(false);
              }}
              className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs text-[#deebff] hover:bg-[#2c333a] transition-colors"
            >
              <span className="flex min-w-0 items-center gap-2">
                <Layers size={14} className="shrink-0 text-[#99a0a8]" />
                <span className="truncate">None</span>
              </span>
              {selectedParentIssueId === null && (
                <Check size={12} className="shrink-0 text-[#579dff]" />
              )}
            </button>

            {isLoading ? (
              <div className="px-3 py-2 text-xs text-[#99a0a8]">
                Loading issues...
              </div>
            ) : (
              issues.map((issueOption) => (
                <button
                  key={issueOption.id}
                  type="button"
                  onClick={() => {
                    onParentIssueChange(issueOption.id);
                    setIsOpen(false);
                  }}
                  className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs text-[#deebff] hover:bg-[#2c333a] transition-colors"
                >
                  <span className="min-w-0 truncate">
                    <span className="font-semibold text-[#99a0a8]">
                      {issueOption.key}
                    </span>{" "}
                    {issueOption.title}
                  </span>
                  {selectedParentIssueId === issueOption.id && (
                    <Check size={12} className="shrink-0 text-[#579dff]" />
                  )}
                </button>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
