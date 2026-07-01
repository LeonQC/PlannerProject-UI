import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { GripVertical } from 'lucide-react';
import type { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onClick: () => void;      // Added click handler prop
  isSelected: boolean;     // Added selection highlight tracker prop
}

export default function TaskCard({ task, onClick, isSelected }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    zIndex: isDragging ? 100 : 1,
    touchAction: 'none',
  };

  return (
    <div 
      ref={setNodeRef} 
      style={style}
      onClick={onClick} // Triggers the sidebar drawer opening mechanism
      className={`group bg-[#22252a] p-3 rounded border transition-all shadow-sm ${
        isSelected 
          ? 'border-[#579dff] ring-1 ring-[#579dff]' // Active selection visual feedback
          : 'border-[#2c3136] hover:border-[#579dff] cursor-pointer'
      }`}
    >
      <div className="flex items-start gap-2 mb-1">
        {/* DRAG HANDLE: We move listeners & attributes here so dragging doesn't hijack card clicks */}
        <div 
          {...attributes} 
          {...listeners} 
          onClick={(e) => e.stopPropagation()} // Prevents drawer from opening when just trying to drag
          className="cursor-grab active:cursor-grabbing p-0.5 hover:bg-[#2c3136] rounded text-[#99a0a8] hover:text-white transition-colors"
        >
          <GripVertical size={16} />
        </div>
        
        <span className="text-[11px] font-bold text-[#99a0a8] uppercase tracking-wider select-none pt-0.5">
          {task.id}
        </span>
      </div>

      <h3 className="text-sm font-medium text-[#deebff] ml-7 group-hover:text-white transition-colors">
        {task.title}
      </h3>
      
      <div className="flex justify-between items-center mt-4 ml-7">
        <div className="text-[10px] uppercase px-1.5 py-0.5 rounded border border-rose-500/30 bg-rose-500/20 text-rose-400 font-bold tracking-wide select-none">
          {task.priority}
        </div>
        <div 
          className="w-6 h-6 rounded-full bg-blue-600 flex items-center justify-center text-[10px] font-bold text-white shadow select-none" 
          title={task.assignee?.name || 'Unassigned'}
        >
          {task.assignee?.name ? task.assignee.name[0].toUpperCase() : '?'}
        </div>
      </div>
    </div>
  );
}