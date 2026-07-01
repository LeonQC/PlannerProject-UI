import React, { useState } from 'react';
import { 
  format, 
  startOfMonth, 
  addMonths, 
  eachMonthOfInterval, 
  differenceInDays,
  startOfDay
} from 'date-fns';
import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';

interface TimelineEpic {
  id: string;
  key: string;
  title: string;
  startDate: Date;
  endDate: Date;
  color: string;
}

// Mock Epics for our timeline - Set around June 2026
const MOCK_EPICS: TimelineEpic[] = [
  {
    id: '1',
    key: 'SCRUM-1',
    title: 'User Authentication & OAuth',
    startDate: new Date(2026, 4, 10), // May 10, 2026
    endDate: new Date(2026, 5, 15),   // June 15, 2026
    color: 'bg-purple-600 border-purple-500'
  },
  {
    id: '2',
    key: 'SCRUM-2',
    title: 'Calendar Dashboard Component',
    startDate: new Date(2026, 5, 1),   // June 1, 2026
    endDate: new Date(2026, 6, 10),   // July 10, 2026
    color: 'bg-emerald-600 border-emerald-500'
  },
  {
    id: '3',
    key: 'SCRUM-3',
    title: 'Payment Gateway Integration',
    startDate: new Date(2026, 5, 12),  // June 12, 2026
    endDate: new Date(2026, 7, 5),    // Aug 5, 2026
    color: 'bg-blue-600 border-blue-500'
  }
];

export const Timeline: React.FC = () => {
  // Set timeline viewport range (showing a 5-month window)
  const [baseDate, setBaseDate] = useState<Date>(new Date(2026, 4, 1)); // Starts May 2026
  
  const timelineStart = startOfMonth(baseDate);
  const timelineEnd = startOfMonth(addMonths(baseDate, 4));

  // Generate the array of months to render in the header
  const months = eachMonthOfInterval({ start: timelineStart, end: timelineEnd });
  
  // Grid constants for calculations
  const DAYS_PER_MONTH = 30.4; // Average weight for uniform column rendering
  const MONTH_CELL_WIDTH = 240; // width of each month column in pixels
  const DAY_WIDTH = MONTH_CELL_WIDTH / DAYS_PER_MONTH;

  // Viewport navigation
  const scrollLeft = () => setBaseDate(prev => addMonths(prev, -1));
  const scrollRight = () => setBaseDate(prev => addMonths(prev, 1));

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col space-y-4">
      
      {/* --- TIMELINE TOOLBAR --- */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Timeline</h2>
          <p className="text-sm text-[#99a0a8]">Plan and map out long-term epic milestones.</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button onClick={scrollLeft} className="p-1.5 bg-[#22272b] hover:bg-[#2c3136] border border-[#454f59] rounded">
            <ChevronLeft size={16} />
          </button>
          <span className="text-sm font-medium px-2">{format(baseDate, 'yyyy')}</span>
          <button onClick={scrollRight} className="p-1.5 bg-[#22272b] hover:bg-[#2c3136] border border-[#454f59] rounded">
            <ChevronRight size={16} />
          </button>
          <button className="bg-[#0c66e4] hover:bg-[#0055cc] text-white px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-1.5 ml-2">
            <Plus size={14} /> Create Epic
          </button>
        </div>
      </div>

      {/* --- MAIN MAIN TIMELINE CONTAINER --- */}
      <div className="flex border border-[#2c3136] rounded-lg bg-[#1d2125] overflow-hidden flex-1">
        
        {/* LEFT COLUMN: Fixed Epics List */}
        <div className="w-[320px] border-r border-[#2c3136] flex flex-col shrink-0">
          {/* Header */}
          <div className="h-12 border-b border-[#2c3136] flex items-center px-4 bg-[#16181a] text-xs font-bold text-[#99a0a8] tracking-wider uppercase">
            Epic Title
          </div>
          {/* Item Rows */}
          <div className="divide-y divide-[#2c3136]/50">
            {MOCK_EPICS.map(epic => (
              <div key={epic.id} className="h-14 flex items-center px-4 hover:bg-[#22272b] transition-colors gap-2">
                <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 bg-[#2c3136] text-purple-300 rounded border border-purple-500/20">⚡ Epic</span>
                <span className="text-xs font-mono text-[#99a0a8]">{epic.key}</span>
                <span className="text-sm font-medium truncate text-[#deebff]">{epic.title}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN: Scrollable Gantt Schedule */}
        <div className="flex-1 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-700">
          
          {/* Time Scale Strip Width calculation */}
          <div style={{ width: months.length * MONTH_CELL_WIDTH }} className="relative flex flex-col h-full">
            
            {/* Header: Months Banner */}
            <div className="h-12 border-b border-[#2c3136] bg-[#16181a] flex">
              {months.map((month, idx) => (
                <div 
                  key={idx} 
                  style={{ width: MONTH_CELL_WIDTH }} 
                  className="border-r border-[#2c3136]/60 h-full flex items-center px-3 text-xs font-semibold text-[#99a0a8]"
                >
                  {format(month, 'MMMM yyyy')}
                </div>
              ))}
            </div>

            {/* Grid Body Rows */}
            <div className="relative divide-y divide-[#2c3136]/50 flex-1">
              
              {/* Background Vertical Column Grid Lines */}
              <div className="absolute inset-0 flex pointer-events-none">
                {months.map((_, idx) => (
                  <div key={idx} style={{ width: MONTH_CELL_WIDTH }} className="border-r border-[#2c3136]/20 h-full" />
                ))}
              </div>

              {/* Interactive Rows containing the Gantt Bar Pill items */}
              {MOCK_EPICS.map(epic => {
                // Calculate horizontal position offset & span widths based on timeline start range
                const daysFromStart = differenceInDays(startOfDay(epic.startDate), startOfDay(timelineStart));
                const epicDurationDays = differenceInDays(startOfDay(epic.endDate), startOfDay(epic.startDate));

                // Guard dimensions against rendering bounds issues out of range
                const leftOffset = Math.max(0, daysFromStart * DAY_WIDTH);
                const barWidth = Math.max(30, epicDurationDays * DAY_WIDTH);

                return (
                  <div key={epic.id} className="h-14 w-full relative flex items-center bg-[#1d2125] hover:bg-[#22272b]/40">
                    
                    {/* The Gantt Bar */}
                    <div
                      style={{
                        position: 'absolute',
                        left: `${leftOffset}px`,
                        width: `${barWidth}px`
                      }}
                      className={`h-7 ${epic.color} text-white rounded-full px-3 border flex items-center shadow-lg shadow-black/20 cursor-pointer transform hover:scale-[1.01] transition-transform duration-100 group`}
                    >
                      <span className="text-xs font-semibold truncate whitespace-nowrap">
                        {format(epic.startDate, 'MMM d')} – {format(epic.endDate, 'MMM d')}
                      </span>
                      
                      {/* Tooltip on hover */}
                      <div className="absolute bottom-9 left-1/2 transform -translate-x-1/2 bg-[#22272b] border border-[#454f59] text-xs py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50">
                        {epic.title} ({epicDurationDays} days)
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </div>
  );
}