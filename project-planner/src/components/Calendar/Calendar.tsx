import React, { useState, useEffect, useCallback, useRef } from "react";
import { useParams } from "react-router-dom";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  isSameMonth,
  isSameDay,
  isWithinInterval,
  addMonths,
  subMonths,
} from "date-fns";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  SlidersHorizontal,
  Plus,
  Loader2,
} from "lucide-react";
import apiClient from "../../services/api";
import type { Sprint, CalendarEvent } from "../../types/types";
import { SprintDetail } from "../Sprint/SprintDetail";

const getSprintColor = (status: number): string => {
  switch (status) {
    case 2:
      return "bg-[#163a2b] text-[#4ade80] border-l-4 border-emerald-500";
    case 3:
      return "bg-[#2c3136] text-[#99a0a8] border-l-4 border-gray-400 opacity-70";
    default:
      return "bg-[#0747a6]/20 text-[#579dff] border-l-4 border-[#0747a6]";
  }
};

export const Calendar: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [rawSprints, setRawSprints] = useState<Sprint[]>([]);
  const [editingSprint, setEditingSprint] = useState<Sprint | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [statusFilter, setStatusFilter] = useState<number[]>([0, 1, 2]);

  // 1. Controlled interactive UI open state
  const [isStatusDropdownOpen, setIsStatusDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // 2. Safely close when users click away from dropdown options
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsStatusDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const buildEvents = useCallback(
    (sprints: Sprint[], statuses: number[]): CalendarEvent[] => {
      return sprints
        .filter(
          (sprint) =>
            sprint.startDate &&
            sprint.endDate &&
            statuses.includes(sprint.status),
        )
        .map((sprint) => ({
          id: `sprint-${sprint.id}`,
          title: sprint.name,
          startDate: new Date(sprint.startDate),
          endDate: new Date(sprint.endDate),
          color: getSprintColor(sprint.status),
        }));
    },
    [],
  );

  const fetchSprintsAsEvents = useCallback(async () => {
    if (!projectId) return;
    try {
      setIsLoading(true);
      const response = await apiClient.get<Sprint[]>(
        `/sprints/project/${projectId}`,
      );
      setRawSprints(response.data);
      const mappedEvents: CalendarEvent[] = buildEvents(
        response.data,
        statusFilter,
      );

      setEvents(mappedEvents);
    } catch (err) {
      console.error("Failed to load sprints into calendar frame", err);
    } finally {
      setIsLoading(false);
    }
  }, [projectId, statusFilter, buildEvents]);

  useEffect(() => {
    fetchSprintsAsEvents();
  }, [fetchSprintsAsEvents]);

  useEffect(() => {
    setEvents(buildEvents(rawSprints, statusFilter));
  }, [rawSprints, statusFilter, buildEvents]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 });
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const daysInGrid = eachDayOfInterval({
    start: calendarStart,
    end: calendarEnd,
  });

  const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri"];

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const setToday = () => setCurrentMonth(new Date());

  const handleSaveSprintDetails = async (updatedFields: {
    name: string;
    startDate: string;
    endDate: string;
    goal: string;
  }) => {
    if (!editingSprint) return;
    try {
      await apiClient.put(`/sprints/${editingSprint.id}`, {
        ...editingSprint,
        ...updatedFields,
      });
      await fetchSprintsAsEvents();
    } catch (err) {
      console.error("Error saving sprint modifications:", err);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full h-screen flex items-center justify-center text-[#99a0a8] bg-[#161a1d]">
        <Loader2 className="animate-spin w-8 h-8" />
      </div>
    );
  }

  return (
    <div className="w-full min-h-screen bg-[#161a1d] text-[#deebff] p-4 font-sans selection:bg-blue-600">
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#2c333a] mb-4">
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search calendar"
              className="bg-[#22272b] border border-[#454f59] rounded px-3 py-1.5 pl-9 text-sm focus:outline-none focus:border-blue-500 w-48"
            />
          </div>
          <button className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded flex items-center gap-1">
            Assignee <span className="text-xs text-gray-400">▼</span>
          </button>

          {/* 3. Changed from 'group' to a state-controlled ref node */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsStatusDropdownOpen(!isStatusDropdownOpen)}
              className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded flex items-center gap-1"
            >
              Status <span className="text-xs text-gray-400">▼</span>
            </button>

            {/* 4. Condition controlled rendering list node container */}
            {isStatusDropdownOpen && (
              <div className="absolute left-0 mt-1 bg-[#1d2125] border border-[#454f59] rounded shadow-lg w-48 z-50 py-1">
                {[
                  { value: 1, label: "Planned" },
                  { value: 2, label: "Active" },
                  { value: 3, label: "Completed" },
                ].map((status) => (
                  <label
                    key={status.value}
                    className="flex items-center gap-2 px-3 py-2 text-sm text-[#deebff] hover:bg-[#2c333a] cursor-pointer select-none"
                  >
                    <input
                      type="checkbox"
                      checked={statusFilter.includes(status.value)}
                      className="accent-blue-500"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setStatusFilter((prev) => [...prev, status.value]);
                        } else {
                          setStatusFilter((prev) =>
                            prev.filter((s) => s !== status.value),
                          );
                        }
                      }}
                    />
                    {status.label}
                  </label>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={setToday}
            className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded font-medium"
          >
            Today
          </button>
          <div className="flex items-center bg-[#22272b] border border-[#454f59] rounded">
            <button
              onClick={prevMonth}
              className="p-1.5 hover:bg-[#2c333a] border-r border-[#454f59]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-3 py-1 text-sm font-medium w-24 text-center">
              {format(currentMonth, "MMM yyyy")}
            </span>
            <button
              onClick={nextMonth}
              className="p-1.5 hover:bg-[#2c333a] border-l border-[#454f59]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
          <button className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded">
            Month ▼
          </button>
          <button className="bg-[#2c3e50] text-blue-400 border border-blue-500/30 p-1.5 rounded hover:bg-blue-900/20">
            <Plus className="h-4 w-4" />
          </button>
          <button className="bg-[#22272b] border border-[#454f59] p-1.5 rounded hover:bg-[#2c333a]">
            <SlidersHorizontal className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* --- CALENDAR GRID --- */}
      <div className="border border-[#2c333a] rounded-lg overflow-hidden bg-[#1d2125]">
        <div className="grid grid-cols-5 border-b border-[#2c333a] bg-[#161a1d]">
          {weekDays.map((day) => (
            <div
              key={day}
              className="p-3 text-sm font-semibold text-gray-400 text-left"
            >
              {day}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-5 auto-rows-[120px]">
          {daysInGrid.map((day) => {
            const dayOfWeek = day.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) return null;

            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isToday = isSameDay(day, new Date());

            const dayEvents = events.filter((event) =>
              isWithinInterval(day, {
                start: event.startDate,
                end: event.endDate,
              }),
            );

            return (
              <div
                key={day.toString()}
                className={`border-b border-r border-[#2c333a] p-2 relative flex flex-col justify-between transition-colors hover:bg-[#22272b]/50 ${
                  !isCurrentMonth ? "opacity-30" : ""
                }`}
              >
                <div className="flex justify-between items-center mb-1">
                  <span
                    className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                      isToday
                        ? "bg-blue-600 text-white font-bold"
                        : "text-gray-400"
                    }`}
                  >
                    {format(day, "d") === "1"
                      ? format(day, "MMM d")
                      : format(day, "d")}
                  </span>
                </div>

                <div className="flex-1 space-y-1 overflow-hidden">
                  {dayEvents.map((event) => {
                    const isEventStart = isSameDay(day, event.startDate);

                    const handleBarClick = (e: React.MouseEvent) => {
                      e.stopPropagation();
                      const numericId = parseInt(
                        event.id.replace("sprint-", ""),
                        10,
                      );
                      const match = rawSprints.find((s) => s.id === numericId);
                      if (match) setEditingSprint(match);
                    };

                    return (
                      <div
                        key={event.id}
                        onClick={handleBarClick}
                        className={`text-xs px-2 py-1 font-medium truncate select-none cursor-pointer h-6 flex items-center ${event.color} ${
                          isEventStart ? "rounded-l" : ""
                        } ${isSameDay(day, event.endDate) ? "rounded-r" : ""}`}
                        style={{
                          marginLeft: isEventStart ? "0" : "-9px",
                          marginRight: isSameDay(day, event.endDate)
                            ? "0"
                            : "-9px",
                        }}
                      >
                        {(isEventStart || day.getDay() === 1) && (
                          <span className="truncate flex items-center gap-1">
                            <span className="text-[10px]">🔄</span>{" "}
                            {event.title}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <SprintDetail
        sprint={editingSprint}
        isOpen={editingSprint !== null}
        onClose={() => setEditingSprint(null)}
        onSave={handleSaveSprintDetails}
      />
    </div>
  );
};
