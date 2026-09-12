import React, { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  Search,
  Plus,
  CheckSquare,
  AlertCircle,
  Filter,
  Loader2,
} from "lucide-react";
import apiClient from "../services/api";
import type { ListIssue } from "../types/types";

export function List() {
  const { projectId } = useParams<{ projectId: string }>();

  const [issues, setIssues] = useState<ListIssue[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState("");

  const fetchProjectIssues = useCallback(async () => {
    if (!projectId) return;
    try {
      setIsLoading(true);
      const response = await apiClient.get<ListIssue[]>(
        `/issues/project/${projectId}`,
      );
      setIssues(response.data);
    } catch (err) {
      console.error("Failed to load project list issues:", err);
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchProjectIssues();
  }, [fetchProjectIssues]);

  // Form Submission: Quick-add row mechanic hooked up to API
  const handleCreateIssue = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !projectId) return;

    try {
      // Optimistic payload matching what your backend typically expects
      const response = await apiClient.post<ListIssue>(`/issues`, {
        title: newTitle,
        projectId: projectId,
        type: "task",
        priority: "medium",
        status: "to-do",
      });

      // Append the newly saved entity from the server response
      setIssues((prev) => [...prev, response.data]);
      setNewTitle("");
      setIsCreating(false);
    } catch (err) {
      console.error("Failed to create issue:", err);
    }
  };

  // Render icons for ticket type categories
  const renderTypeIcon = (type: ListIssue["type"]) => {
    switch (type) {
      case "story":
        return (
          <span className="text-[12px]" title="Story">
            📗
          </span>
        );
      case "bug":
        return (
          <div
            className="w-3.5 h-3.5 bg-[#ca3521] rounded-sm flex items-center justify-center text-white"
            title="Bug"
          >
            <AlertCircle size={10} strokeWidth={3} />
          </div>
        );
      case "task":
        return (
          <div
            className="w-3.5 h-3.5 bg-[#4bade8] rounded-sm flex items-center justify-center text-white"
            title="Task"
          >
            <CheckSquare size={10} strokeWidth={3} />
          </div>
        );
    }
  };

  // Render icons for priorities
  const renderPriorityIcon = (priority: ListIssue["priority"]) => {
    switch (priority) {
      case "highest":
        return (
          <span className="text-[#ca3521] text-xs font-bold" title="Highest">
            ▲
          </span>
        );
      case "high":
        return (
          <span className="text-[#ffab00] text-xs font-bold" title="High">
            ▲
          </span>
        );
      case "medium":
        return (
          <span className="text-[#4bade8] text-xs font-bold" title="Medium">
            ═
          </span>
        );
      case "low":
        return (
          <span className="text-[#1f845a] text-xs font-bold" title="Low">
            ▼
          </span>
        );
    }
  };

  // Filter criteria processing
  const filteredIssues = issues.filter(
    (issue) =>
      issue.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      issue.key?.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  // Loading Screen Skeleton Wrapper
  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-[#99a0a8] bg-[#16181a]">
        <Loader2 className="animate-spin w-7 h-7" />
      </div>
    );
  }

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col space-y-4">
      {/* --- LIST WORKSPACE HEADER --- */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">List</h2>
          <p className="text-sm text-[#99a0a8]">
            Search, order, and audit all items within this project space.
          </p>
        </div>
      </div>

      {/* --- SEARCH FILTER CONTROLS --- */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-[#99a0a8]" />
          <input
            type="text"
            placeholder="Filter list..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#22272b] border border-[#454f59] rounded px-3 py-1 pl-8 text-xs focus:outline-none focus:border-blue-500 w-64 text-white placeholder-[#99a0a8]"
          />
        </div>
        <button
          onClick={() => setSearchTerm("")}
          className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c3136] text-xs px-2.5 py-1 rounded font-medium text-[#99a0a8] flex items-center gap-1.5"
        >
          <Filter size={12} /> Clear Filters
        </button>
      </div>

      {/* --- PRIMARY DATA LIST TABLE --- */}
      <div className="border border-[#2c3136] rounded-lg overflow-hidden bg-[#1d2125]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[800px]">
            <thead>
              <tr className="bg-[#16181a] text-xs font-semibold text-[#99a0a8] border-b border-[#2c3136] h-10 select-none">
                <th className="w-[42%] px-3">Title</th>
                <th className="w-[12%] px-3">Status</th>
                <th className="w-[12%] px-3">Assignee</th>
                <th className="w-[12%] px-3">Reporter</th>
                <th className="w-[6%] px-3 text-center">Priority</th>
                <th className="w-[6%] pr-4 text-center">Story Points</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#2c3136]/60 text-sm">
              {filteredIssues.length === 0 ? (
                <tr>
                  <td
                    colSpan={8}
                    className="text-center py-8 text-xs text-[#99a0a8] italic"
                  >
                    No matching items discovered in this layout scope.
                  </td>
                </tr>
              ) : (
                filteredIssues.map((issue) => (
                  <tr
                    key={issue.id}
                    className="hover:bg-[#22272b]/50 group transition-colors h-11"
                  >
                    <td
                      className="px-3 text-[#deebff] font-normal group-hover:text-white transition-colors align-middle truncate"
                      title={issue.title}
                    >
                      {issue.title}
                    </td>
                    <td className="px-3 align-middle">
                      <span
                        className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider whitespace-nowrap ${
                          issue.status === "done"
                            ? "bg-[#1f845a]/20 text-[#4ade80] border border-[#1f845a]/30"
                            : issue.status === "in-progress"
                              ? "bg-[#0c66e4]/20 text-[#579dff] border border-[#0c66e4]/30"
                              : "bg-[#2c3136] text-[#99a0a8]"
                        }`}
                      >
                        {issue.status === "done"
                          ? "Done"
                          : issue.status === "in-progress"
                            ? "In Progress"
                            : "To Do"}
                      </span>
                    </td>
                    <td className="px-3 text-[#deebff] align-middle truncate">
                      {issue.assignee === "Unassigned" || !issue.assignee ? (
                        <span className="text-[#5e6c84] italic">
                          Unassigned
                        </span>
                      ) : (
                        issue.assignee
                      )}
                    </td>
                    <td className="px-3 text-[#deebff] align-middle truncate">
                      {issue.reporter}
                    </td>
                    <td className="px-3 align-middle">
                      <div className="flex items-center justify-center w-full">
                        {renderPriorityIcon(issue.priority)}
                      </div>
                    </td>
                    <td className="pr-4 align-middle">
                      <div className="flex items-center justify-center w-full">
                        {issue.storyPoints !== undefined &&
                        issue.storyPoints !== null ? (
                          <span className="bg-[#22272b] text-[#99a0a8] text-xs px-2 py-0.5 rounded-full font-bold border border-[#2c3136]">
                            {issue.storyPoints}
                          </span>
                        ) : (
                          <span className="text-gray-600 font-mono">-</span>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}

              {/* Inline Row Item Creation Block */}
              <tr className="bg-[#1d2125]">
                <td colSpan={8} className="p-0">
                  {isCreating ? (
                    <form
                      onSubmit={handleCreateIssue}
                      className="flex items-center w-full h-11 px-4 gap-2 bg-[#22272b]"
                    >
                      <span className="text-xs text-gray-500 font-mono select-none">
                        🆕
                      </span>
                      <input
                        type="text"
                        autoFocus
                        placeholder="What needs to be done?"
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="bg-transparent border-none text-sm text-white focus:outline-none flex-1 placeholder-gray-500"
                      />
                      <button
                        type="submit"
                        className="text-xs bg-[#0c66e4] hover:bg-[#0055cc] text-white font-semibold px-2.5 py-1 rounded"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsCreating(false)}
                        className="text-xs text-[#99a0a8] hover:text-white px-2 py-1"
                      >
                        Cancel
                      </button>
                    </form>
                  ) : (
                    <div
                      onClick={() => setIsCreating(true)}
                      className="flex items-center gap-2 px-4 h-11 text-xs text-[#99a0a8] hover:bg-[#22272b]/50 cursor-pointer transition-colors select-none font-medium w-full"
                    >
                      <Plus size={14} /> <span>Create item</span>
                    </div>
                  )}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
