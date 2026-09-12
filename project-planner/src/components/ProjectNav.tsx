import React from "react";
import { NavLink, useParams } from "react-router-dom";
import {
  BarChart2,
  Calendar,
  KanbanSquare,
  ListTodo,
  Clock,
  Code2,
  Archive,
} from "lucide-react";

export const ProjectNav: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();

  if (!projectId) return null;

  const navItems = [
    { name: "Summary", path: "summary", icon: BarChart2 },
    { name: "Backlog", path: "backlog", icon: ListTodo },
    { name: "Board", path: "board", icon: KanbanSquare },
    { name: "Calendar", path: "calendar", icon: Calendar },
    // { name: "Timeline", path: "timeline", icon: Clock },
    { name: "List", path: "list", icon: ListTodo },
    { name: "Development", path: "development", icon: Code2 },
    { name: "Archived", path: "archived", icon: Archive },
  ];

  return (
    <nav className="w-full bg-[#1c1e20] border-b border-slate-800 px-6 flex items-center gap-1 overflow-x-auto scrollbar-none">
      {navItems.map((item) => {
        const Icon = item.icon;
        const fullPath = `/app/project/${projectId}/${item.path}`;

        return (
          <NavLink
            key={item.path}
            to={fullPath}
            className={({ isActive }) => `
              flex items-center gap-2 px-4 py-3 text-sm font-medium border-b-2 transition-all duration-150 whitespace-nowrap
              ${
                isActive
                  ? "border-blue-500 text-blue-400 bg-blue-500/5 font-semibold"
                  : "border-transparent text-slate-400 hover:text-slate-200 hover:border-slate-700"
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
