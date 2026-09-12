import { useState, useRef, useEffect, useMemo } from "react";
import { ChevronDown, Check } from "lucide-react";
import { STATUS, statusFromValue, type StatusKey } from "../../types/types";

interface IssueStatusDropdownProps {
  issue: {
    status: StatusKey | number; // ✅ allow safe fallback if API leaks number
  };
  onStatusChange: (status: StatusKey) => void;
}

export function IssueStatusDropdown({
  issue,
  onStatusChange,
}: IssueStatusDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // -----------------------------
  // Close on outside click
  // -----------------------------
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  // -----------------------------
  // SAFE STATUS NORMALIZATION
  // -----------------------------
  const normalizedStatus: StatusKey | null = useMemo(() => {
    if (typeof issue.status === "string") {
      return issue.status as StatusKey;
    }

    if (typeof issue.status === "number") {
      return (
        statusFromValue[issue.status as keyof typeof statusFromValue] ?? null
      );
    }

    return null;
  }, [issue.status]);

  // -----------------------------
  // Guard invalid state
  // -----------------------------
  if (!normalizedStatus || !STATUS[normalizedStatus]) {
    return (
      <div className="text-xs text-red-400">
        Invalid status: {String(issue.status)}
      </div>
    );
  }

  const activeOption = STATUS[normalizedStatus];

  const statusEntries = Object.entries(STATUS) as Array<
    [StatusKey, (typeof STATUS)[StatusKey]]
  >;

  return (
    <div className="relative w-full" ref={dropdownRef}>
      {/* Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center justify-between w-max gap-2 px-3 py-1.5 rounded text-xs font-bold border border-[#444c54] transition ${activeOption.color} hover:brightness-110`}
      >
        <span>{activeOption.label}</span>
        <ChevronDown size={14} />
      </button>

      {/* Dropdown */}
      {isOpen && (
        <div className="absolute left-0 mt-1 w-48 rounded-md bg-[#1d2125] border border-[#2c3136] shadow-xl z-50 py-1">
          {statusEntries.map(([key, option]) => (
            <button
              key={key}
              onClick={() => {
                onStatusChange(key); // ✅ always string StatusKey
                setIsOpen(false);
              }}
              className="w-full text-left px-4 py-2 text-xs flex items-center justify-between text-[#deebff] hover:bg-[#252a30] transition-colors"
            >
              <span className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${option.color}`} />
                {option.label}
              </span>

              {normalizedStatus === key && (
                <Check size={12} className="text-[#00875a]" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
