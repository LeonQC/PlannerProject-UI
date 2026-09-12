import { ChevronDown, Check } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { PRIORITY, type PriorityKey } from "../../types/types";

const priorityCircleClass: Record<PriorityKey, string> = {
  LOW: "bg-gray-400",
  MEDIUM: "bg-yellow-400",
  HIGH: "bg-red-500",
};

interface PriorityDropdownProps {
  label: string;
  selectedPriority: PriorityKey;
  onPriorityChange: (priority: PriorityKey) => void;
}

export function PriorityDropdown({
  label,
  selectedPriority,
  onPriorityChange,
}: PriorityDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const priorityEntries = Object.entries(PRIORITY) as Array<
    [PriorityKey, (typeof PRIORITY)[PriorityKey]]
  >;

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

  const selectedOption = PRIORITY[selectedPriority] ?? PRIORITY.LOW;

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
            <span
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                priorityCircleClass[selectedPriority]
              }`}
            />
            <span className="truncate">{selectedOption.label}</span>
          </span>
          <ChevronDown
            size={14}
            className={`shrink-0 text-[#99a0a8] transition-transform ${
              isOpen ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpen && (
          <div className="absolute left-0 top-full z-50 mt-1 w-full min-w-[160px] rounded bg-[#1d2125] border border-[#2c3136] shadow-2xl py-1">
            {priorityEntries.map(([key, option]) => (
              <button
                key={key}
                type="button"
                onClick={() => {
                  onPriorityChange(key);
                  setIsOpen(false);
                }}
                className="flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-xs text-[#deebff] hover:bg-[#2c333a] transition-colors"
              >
                <span className="flex min-w-0 items-center gap-2">
                  <span
                    className={`h-2.5 w-2.5 shrink-0 rounded-full ${priorityCircleClass[key]}`}
                  />
                  <span className="truncate">{option.label}</span>
                </span>
                {selectedPriority === key && (
                  <Check size={12} className="shrink-0 text-[#579dff]" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
