import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  BarChart2, 
  Calendar, 
  KanbanSquare, 
  ListTodo, 
  Clock, 
  Code2, 
  Archive 
} from 'lucide-react';

export const ProjectNav: React.FC = () => {
  // Navigation item configurations matching your active dashboard tabs
  const navItems = [
    { name: 'Summary', path: '/app/summary', icon: BarChart2 },
    { name: 'Timeline', path: '/app/timeline', icon: Clock },
    { name: 'Board', path: '/app/board', icon: KanbanSquare },
    { name: 'Backlog', path: '/app/backlog', icon: ListTodo },
    { name: 'Calendar', path: '/app/calendar', icon: Calendar },
    { name: 'List', path: '/app/list', icon: ListTodo },
    { name: 'Development', path: '/app/development', icon: Code2 },
    { name: 'Archived work items', path: '/app/archived', icon: Archive },
  ];

  return (
  <nav className="w-full bg-[#1c1e20] border-b border-slate-800 px-6 flex items-center gap-1 overflow-x-auto scrollbar-none">
    {navItems.map((item) => {
      const Icon = item.icon;
      
      return (
        <NavLink
          key={item.path}
          to={item.path} // Absolute paths (e.g., /app/timeline) ensure clean routing shifts
          end={item.path === '/app/summary'} // Updated to match the absolute path schema precisely
          className={({ isActive }) => `
            flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-150 whitespace-nowrap
            ${isActive 
              ? 'border-blue-500 text-blue-400 bg-blue-500/5 font-semibold' 
              : 'border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700'
            }
          `}
        >
          <Icon className="w-4 h-4 shrink-0" />
          <span>{item.name}</span>
        </NavLink>
      );
    })}
  </nav>
);
};