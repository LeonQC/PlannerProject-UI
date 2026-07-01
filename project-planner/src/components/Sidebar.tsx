// src/components/Sidebar.tsx
import React, { useState, useEffect } from 'react';
import { 
  User, 
  History, 
  Globe, 
  Plus, 
  MoreHorizontal, 
  Menu,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  FolderDot
} from 'lucide-react';
import apiClient from '../services/api';
import { NewProject } from './NewProject';
import type { UserResponseDto } from '../types/user';
import type { ProjectResponseDto } from '../types/project';

interface SidebarProps {
  user: UserResponseDto | null;
  isCollapsedGlobal?: boolean;
}

export const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [projects, setProjects] = useState<ProjectResponseDto[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  
  // 1. Track the active project ID dynamically instead of hardcoding idx === 0
  const [activeProjectId, setActiveProjectId] = useState<number | null>(null);

  const getAvatarBgColor = (index: number) => {
    const variants = ['bg-blue-600', 'bg-emerald-600', 'bg-purple-600', 'bg-amber-600', 'bg-rose-600'];
    return variants[index % variants.length];
  };

  console.log("PROJECTS:", projects);

  useEffect(() => {
    if (!user) {
      setProjects([]);
      setActiveProjectId(null);
      return;
    }

    const fetchUserProjects = async () => {
      setIsLoadingProjects(true);
      try {
        const response = await apiClient.get<ProjectResponseDto[]>('/projects');
        setProjects(response.data);
        
        // Auto-select the first project on initial load if none is selected yet
        if (response.data.length > 0 && activeProjectId === null) {
          setActiveProjectId(response.data[0].id);
        }
      } catch (error) {
        console.error("Failed to load user-assigned projects structure:", error);
      } finally {
        setIsLoadingProjects(false);
      }
    };

    fetchUserProjects();
  }, [user]);

  const handleProjectCreated = (newProject: ProjectResponseDto) => {
    setProjects((prev) => [...prev, newProject]);
    // Automatically switch active selection focus to your newly minted project
    setActiveProjectId(newProject.id); 
  };

  return (
    <>
      <aside 
        className={`bg-[#1a1d20] text-[#deebff] flex flex-col border-r border-[#2c3136] transition-all duration-300 relative ${
          isCollapsed ? 'w-16' : 'w-64'
        }`}
      >
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-6 bg-[#2c3136] hover:bg-[#3b4248] text-white p-1 rounded-full border border-[#444c54] transition z-50"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <div className={`p-4 flex items-center gap-3 border-b border-[#2c3136] ${isCollapsed ? 'justify-center' : ''}`}>
          <div className="bg-blue-600 p-1.5 rounded text-white flex-shrink-0">
            <FolderKanban size={20} />
          </div>
          {!isCollapsed && <span className="font-semibold text-lg tracking-wide whitespace-nowrap">Project Planner</span>}
        </div>

        <div className="flex-1 py-4 overflow-y-auto space-y-6">
          <nav className="px-3 space-y-1">
            <SidebarItem icon={<User size={20} />} label="For you" isCollapsed={isCollapsed} />
            <SidebarItem icon={<History size={20} />} label="Recent" isCollapsed={isCollapsed} />
          </nav>

          <div className="px-3">
            <div className={`flex items-center justify-between text-[#99a0a8] px-3 mb-2 text-xs font-bold uppercase tracking-wider ${isCollapsed ? 'justify-center' : ''}`}>
              {isCollapsed ? (
                <Globe size={16} className="text-[#99a0a8]" />
              ) : (
                <>
                  <div className="flex items-center gap-2">
                    <Globe size={16} />
                    <span>My Projects</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button 
                      onClick={() => setIsNewProjectOpen(true)}
                      disabled={!user}
                      className="hover:text-white transition disabled:opacity-30 disabled:pointer-events-none" 
                      aria-label="Create project"
                    >
                      <Plus size={14} />
                    </button>
                    <button className="hover:text-white transition"><MoreHorizontal size={14} /></button>
                  </div>
                </>
              )}
            </div>

            <div className="space-y-1">
              {!isCollapsed && projects.length > 0 && (
                <span className="text-[11px] font-bold text-[#8993a4] px-3 block mb-1">Assigned Workspaces</span>
              )}

              {isLoadingProjects ? (
                <div className="flex items-center justify-center py-4 text-[#8993a4] gap-2">
                  <div className="w-4 h-4 border-2 border-slate-500 border-t-transparent rounded-full animate-spin" />
                  {!isCollapsed && <span className="text-xs">Loading projects...</span>}
                </div>
              ) : projects.length === 0 ? (
                <div className={`px-3 py-2 text-xs text-slate-500 flex items-center gap-2 ${isCollapsed ? 'justify-center' : ''}`}>
                  <FolderDot size={16} className="opacity-60" />
                  {!isCollapsed && <span className="italic">No projects assigned</span>}
                </div>
              ) : (
                projects.map((project, idx) => (
                  <SidebarItem 
                    key={project.id}
                    icon={
                      <div className={`w-5 h-5 ${getAvatarBgColor(idx)} rounded flex items-center justify-center font-bold text-[10px] text-white flex-shrink-0 uppercase`}>
                        {project.key?.substring(0, 3) ?? ""}
                      </div>
                    } 
                    label={project.name} 
                    isCollapsed={isCollapsed}
                    // Evaluate active configuration dynamically
                    active={project.id == activeProjectId} 
                    // Update active state selection upon mouse interaction clicks
                    onClick={() => setActiveProjectId(project.id)}
                  />
                ))
              )}

              <SidebarItem icon={<Menu size={20} />} label="All projects" isCollapsed={isCollapsed} />
            </div>
          </div>
        </div>
      </aside>

      {user && (
        <NewProject 
          isOpen={isNewProjectOpen} 
          onClose={() => setIsNewProjectOpen(false)} 
          onProjectCreated={handleProjectCreated}
          userId={user.id}
        />
      )}
    </>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  isCollapsed: boolean;
  active?: boolean;
  onClick?: () => void; // Included an optional user callback type mapping signature
}

function SidebarItem({ icon, label, isCollapsed, active = false, onClick }: SidebarItemProps) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-all relative group text-left ${
        active 
          ? 'bg-[#243854] text-[#579dff] border-l-2 border-[#579dff] rounded-l-none' 
          : 'hover:bg-[#2c3136] text-[#c1c7d0] hover:text-[#deebff]'
      } ${isCollapsed ? 'justify-center' : ''}`}
    >
      {icon}
      
      {!isCollapsed ? (
        <span className="truncate">{label}</span>
      ) : (
        <div className="absolute left-full ml-4 px-2 py-1 bg-slate-800 text-xs text-white rounded opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-md">
          {label}
        </div>
      )}
    </button>
  );
}