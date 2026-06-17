import React, { useState } from 'react';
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
  subMonths
} from 'date-fns';
import { ChevronLeft, ChevronRight, Search, SlidersHorizontal, Plus } from 'lucide-react';
import type { CalendarEvent } from '../types';

// Mock Data matching your image
const MOCK_EVENTS: CalendarEvent[] = [
  {
    id: 'sprint-2',
    title: 'SCRUM Sprint 2',
    startDate: new Date(2026, 5, 1), // June 1, 2026
    endDate: new Date(2026, 5, 4),   // June 4, 2026
    color: 'bg-[#163a2b] text-[#4ade80] border-l-4 border-emerald-500' // Jira-like dark green
  }
];

export const Calendar: React.FC = () => {
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date(2026, 5, 1)); // June 2026

  // 1. Calculate grid dates
  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 1 }); // 1 = Monday, matching your image
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const daysInGrid = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri']; // Filtered to work week like your UI

  // Navigation handlers
  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const setToday = () => setCurrentMonth(new Date(2026, 5, 4)); // Locked to your current snapshot date

  return (
    <div className="w-full min-h-screen bg-[#161a1d] text-[#deebff] p-4 font-sans selection:bg-blue-600">
      
      {/* --- JIRA TOOLBAR --- */}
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
          <button className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded flex items-center gap-1">
            Type <span className="text-xs text-gray-400">▼</span>
          </button>
          <button className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded flex items-center gap-1">
            Status <span className="text-xs text-gray-400">▼</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button onClick={setToday} className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c333a] text-sm px-3 py-1.5 rounded font-medium">
            Today
          </button>
          <div className="flex items-center bg-[#22272b] border border-[#454f59] rounded">
            <button onClick={prevMonth} className="p-1.5 hover:bg-[#2c333a] border-r border-[#454f59]">
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="px-3 py-1 text-sm font-medium">
              {format(currentMonth, 'MMM yyyy')}
            </span>
            <button onClick={nextMonth} className="p-1.5 hover:bg-[#2c333a] border-l border-[#454f59]">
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
        
        {/* Days Header */}
        <div className="grid grid-cols-5 border-b border-[#2c333a] bg-[#161a1d]">
          {weekDays.map((day) => (
            <div key={day} className="p-3 text-sm font-semibold text-gray-400 text-left">
              {day}
            </div>
          ))}
        </div>

        {/* Days Grid */}
        <div className="grid grid-cols-5 auto-rows-[120px]">
          {daysInGrid.map((day) => {
            // Filter out weekends to match your exact image aspect layout (Mon-Fri)
            const dayOfWeek = day.getDay();
            if (dayOfWeek === 0 || dayOfWeek === 6) return null;

            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isToday = isSameDay(day, new Date(2026, 5, 4)); // Matching June 4 highlight

            // Check what events land on this specific day
            const dayEvents = MOCK_EVENTS.filter(event => 
              isWithinInterval(day, { start: event.startDate, end: event.endDate })
            );

            return (
              <div 
                key={day.toString()} 
                className={`border-b border-r border-[#2c333a] p-2 relative flex flex-col justify-between transition-colors hover:bg-[#22272b]/50 ${
                  !isCurrentMonth ? 'opacity-30' : ''
                }`}
              >
                {/* Date Number Label */}
                <div className="flex justify-between items-center mb-1">
                  <span className={`text-xs font-semibold px-1.5 py-0.5 rounded ${
                    isToday ? 'bg-blue-600 text-white font-bold' : 'text-gray-400'
                  }`}>
                    {format(day, 'd') === '1' ? format(day, 'MMM d') : format(day, 'd')}
                  </span>
                </div>

                {/* Events container inside the day slot */}
                <div className="flex-1 space-y-1 overflow-hidden">
                  {dayEvents.map((event) => {
                    const isEventStart = isSameDay(day, event.startDate);
                    
                    return (
                      <div 
                        key={event.id}
                        className={`text-xs px-2 py-1 font-medium truncate select-none cursor-pointer h-6 flex items-center ${event.color} ${
                          isEventStart ? 'rounded-l' : ''
                        } ${
                          isSameDay(day, event.endDate) ? 'rounded-r' : ''
                        }`}
                        style={{
                          // Visual continuity for spanning blocks across cells
                          marginLeft: isEventStart ? '0' : '-9px',
                          marginRight: isSameDay(day, event.endDate) ? '0' : '-9px'
                        }}
                      >
                        {/* Only show text on the starting cell, or Monday if it spans weeks */}
                        {(isEventStart || day.getDay() === 1) && (
                          <span className="truncate flex items-center gap-1">
                            <span className="text-[10px]">🔄</span> {event.title}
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
    </div>
  );
};