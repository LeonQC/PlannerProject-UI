import { useState } from "react";
import {
  Search,
  ArchiveRestore,
  Trash2,
  AlertCircle,
  CheckSquare,
  Archive,
  Info,
} from "lucide-react";
import type { ArchivedIssue } from "../types/types";

const INITIAL_ARCHIVED_ISSUES: ArchivedIssue[] = [
  {
    id: "arch-1",
    key: "SCRUM-4",
    title: "Legacy support for Internet Explorer 11 flexbox patches",
    type: "task",
    archivedAt: "2026-04-12",
    archivedBy: "Sarah Connor",
    originalStatus: "done",
  },
  {
    id: "arch-2",
    key: "SCRUM-9",
    title: "Deprecate old local-storage caching service alternative layers",
    type: "story",
    archivedAt: "2026-05-20",
    archivedBy: "Alex Mercer",
    originalStatus: "done",
  },
  {
    id: "arch-3",
    key: "SCRUM-2",
    title: "Experimental proof-of-concept: Web3 wallet authentication",
    type: "story",
    archivedAt: "2026-06-01",
    archivedBy: "Jane Doe",
    originalStatus: "to-do",
  },
  {
    id: "arch-4",
    key: "SCRUM-18",
    title: "Investigate memory leaks caused by WebGL test wrappers",
    type: "bug",
    archivedAt: "2026-06-02",
    archivedBy: "Alex Mercer",
    originalStatus: "in-progress",
  },
];

export function Archived() {
  const [archivedItems, setArchivedItems] = useState<ArchivedIssue[]>(
    INITIAL_ARCHIVED_ISSUES,
  );
  const [searchTerm, setSearchTerm] = useState("");

  // Handle restoring an item back to the project lifecycle
  const handleRestore = (id: string, itemKey: string) => {
    setArchivedItems((prev) => prev.filter((item) => item.id !== id));
    alert(
      `${itemKey} has been successfully restored back to your active Backlog pool!`,
    );
  };

  // Helper renderer for ticket type icons
  const renderTypeIcon = (type: ArchivedIssue["type"]) => {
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

  const filteredItems = archivedItems.filter(
    (item) =>
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.key.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col space-y-4">
      {/* --- ARCHIVE WORKSPACE HEADER --- */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Archive size={24} className="text-[#99a0a8]" /> Archived Work Items
          </h2>
          <p className="text-sm text-[#99a0a8]">
            View historical records of tickets removed from current boards or
            active lists.
          </p>
        </div>
      </div>

      {/* --- NOTICE INFO BANNER --- */}
      <div className="bg-[#22272b] border-l-4 border-amber-500/70 p-3 rounded flex gap-3 text-xs text-[#99a0a8] max-w-4xl">
        <Info size={16} className="text-amber-400 shrink-0 mt-0.5" />
        <p>
          Archived items are completely isolated from active calculations,
          search queries, and velocity burndown reports. Restoring an item will
          drop it back into the unassigned backlog queue automatically.
        </p>
      </div>

      {/* --- SEARCH FILTER CONTROL --- */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-[#99a0a8]" />
          <input
            type="text"
            placeholder="Search archived items..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#22272b] border border-[#454f59] rounded px-3 py-1 pl-8 text-xs focus:outline-none focus:border-blue-500 w-64 text-white placeholder-[#99a0a8]"
          />
        </div>
      </div>

      {/* --- ARCHIVE DATA LIST MATRIX --- */}
      <div className="border border-[#2c3136] rounded-lg overflow-hidden bg-[#1d2125] max-w-6xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[700px]">
            <thead>
              <tr className="bg-[#16181a] text-xs font-semibold text-[#99a0a8] border-b border-[#2c3136] h-10 select-none">
                <th className="w-[5%] pl-4 text-center">Type</th>
                <th className="w-[12%] px-3">Key</th>
                <th className="w-[45%] px-3">Summary</th>
                <th className="w-[15%] px-3">Archived Date</th>
                <th className="w-[13%] px-3">Archived By</th>
                <th className="w-[10%] pr-4 text-center">Actions</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-[#2c3136]/60 text-sm">
              {filteredItems.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="p-8 text-center text-xs text-[#99a0a8] italic bg-[#1d2125]"
                  >
                    No matching archived records found.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-[#22272b]/30 group transition-colors h-12"
                  >
                    {/* Type Icon */}
                    <td className="pl-4 align-middle text-center">
                      {renderTypeIcon(item.type)}
                    </td>

                    {/* Issue Key */}
                    <td className="px-3 font-mono text-xs text-[#99a0a8] font-medium tracking-wide align-middle">
                      {item.key}
                    </td>

                    {/* Summary */}
                    <td
                      className="px-3 text-[#deebff] align-middle truncate line-through decoration-gray-600"
                      title={item.title}
                    >
                      {item.title}
                    </td>

                    {/* Archived At Date */}
                    <td className="px-3 text-xs text-[#99a0a8] align-middle font-mono">
                      {item.archivedAt}
                    </td>

                    {/* Archived By Author */}
                    <td className="px-3 text-xs text-[#deebff] align-middle truncate">
                      {item.archivedBy}
                    </td>

                    {/* Action Triggers */}
                    <td className="pr-4 align-middle">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => handleRestore(item.id, item.key)}
                          className="p-1.5 hover:bg-[#2c3136] rounded text-[#579dff] hover:text-blue-300 transition-colors"
                          title="Restore item to Backlog"
                        >
                          <ArchiveRestore size={15} />
                        </button>
                        <button
                          onClick={() =>
                            alert(
                              `Permanently deleting items isn't available in standard history templates.`,
                            )
                          }
                          className="p-1.5 hover:bg-[#ca3521]/20 rounded text-[#99a0a8] hover:text-red-400 transition-colors"
                          title="Delete permanently"
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
