import type { Task, ColumnStatus } from '../types';
import TaskCard from './TaskCard';
import { useDroppable } from '@dnd-kit/core';
import { Plus, MoreHorizontal } from 'lucide-react';

interface KanbanColumnProps {
  title: string;
  status: ColumnStatus;
  tasks: Task[];
  onTaskClick: (task: Task) => void;   // Added function prop from KanbanBoard
  selectedTaskId?: string;             // Added current selected ID pointer
}

export default function KanbanColumn({ 
  title, 
  status, 
  tasks, 
  onTaskClick, 
  selectedTaskId 
}: KanbanColumnProps) {
  const { setNodeRef } = useDroppable({ id: status });

  return (
    <div className="w-72 flex flex-col bg-[#1a1d20] rounded-lg border border-[#2c3136] h-full min-h-[150px]">
      {/* Column Header */}
      <div className="p-3 flex items-center justify-between group select-none">
        <div className="flex items-center gap-2">
          <h2 className="text-xs font-bold text-[#99a0a8] uppercase tracking-wider">
            {title}
          </h2>
          <span className="bg-[#22252a] text-[#c1c7d0] text-[10px] px-2 py-0.5 rounded-full font-bold">
            {tasks.length}
          </span>
        </div>
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button className="p-1 hover:bg-[#2c3136] rounded text-[#99a0a8]"><Plus size={14} /></button>
          <button className="p-1 hover:bg-[#2c3136] rounded text-[#99a0a8]"><MoreHorizontal size={14} /></button>
        </div>
      </div>

      {/* Task List Container */}
      <div 
        ref={setNodeRef} 
        className="flex-1 overflow-y-auto px-2 pb-4 space-y-3 scrollbar-thin scrollbar-thumb-[#2c3136] scrollbar-track-transparent min-h-[100px]"
      >
        {tasks.map((task) => (
          <TaskCard 
            key={task.id} 
            task={task} 
            onClick={() => onTaskClick(task)}       // Pass click upward to parent state
            isSelected={selectedTaskId === task.id} // Pass active highlight truth check
          />
        ))}
        
        {/* Placeholder for "Quick Create" */}
        <button className="w-full py-2 flex items-center gap-2 text-[#99a0a8] hover:text-[#deebff] hover:bg-[#2c3136] rounded-md px-2 transition-colors text-sm group select-none">
          <Plus size={16} className="group-hover:scale-110 transition-transform" />
          <span>Create issue</span>
        </button>
      </div>
    </div>
  );
}