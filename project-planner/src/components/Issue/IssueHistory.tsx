import { Clock } from "lucide-react";
import { formatActivityDate, type IssueHistoryEntry } from "../../types/types";

interface IssueHistoryProps {
  historyEntries: IssueHistoryEntry[];
  isLoading: boolean;
}

const formatHistoryValue = (value: string | null) => {
  if (value === null || value === "") return "None";
  return value;
};

export function HistoryRow({ entry }: { entry: IssueHistoryEntry }) {
  return (
    <div className="flex gap-3 items-start animation-fade-in">
      <div className="w-7 h-7 rounded-full bg-[#16181a] border border-[#2c3136] flex items-center justify-center text-[#99a0a8] text-[10px] font-semibold shrink-0 select-none">
        <Clock size={12} />
      </div>

      <div className="min-w-0 flex-1 rounded border border-[#2c3136] bg-[#1d2125]/60 px-3 py-2">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
          <span className="text-xs font-semibold text-[#deebff]">
            User #{entry.changedByUserId}
          </span>
          <span className="text-xs text-[#99a0a8]">
            updated{" "}
            <span className="text-gray-300 font-medium">{entry.field}</span>
          </span>
          <span className="text-[10px] text-[#8993a4] ml-auto">
            {formatActivityDate(entry.changedAt)}
          </span>
        </div>

        <div className="mt-1.5 flex min-w-0 items-center gap-1.5 text-xs">
          <span className="truncate rounded bg-[#16181a] px-2 py-0.5 text-[#8993a4] max-w-[150px] line-through decoration-red-500/20">
            {formatHistoryValue(entry.oldValue)}
          </span>
          <span className="text-gray-600 text-[10px]">to</span>
          <span className="truncate rounded bg-[#22252a] border border-[#2c3136] px-2 py-0.5 text-[#579dff] font-medium max-w-[150px]">
            {formatHistoryValue(entry.newValue)}
          </span>
        </div>
      </div>
    </div>
  );
}

export function IssueHistory({
  historyEntries,
  isLoading,
}: IssueHistoryProps) {
  return (
    <div className="space-y-4">
      {isLoading ? (
        <div className="text-xs text-[#8993a4] py-2 pl-1 animate-pulse">
          Loading change histories...
        </div>
      ) : historyEntries.length > 0 ? (
        historyEntries.map((entry) => (
          <HistoryRow key={entry.id} entry={entry} />
        ))
      ) : (
        <div className="text-xs text-[#8993a4] py-6 text-center border border-dashed border-[#2c3136] rounded-md bg-[#16181a]/20">
          No history recorded for this issue.
        </div>
      )}
    </div>
  );
}
