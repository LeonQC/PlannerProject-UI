import React, { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import {
  User,
  History,
  Globe,
  Plus,
  ChevronLeft,
  ChevronRight,
  FolderKanban,
  UserPlus,
  X,
} from "lucide-react";
import { createPortal } from "react-dom";
import apiClient from "../services/api";
import { NewProject } from "./NewProject";
import type { UserResponseDto } from "../types/user";
import type { ProjectResponseDto } from "../types/project";
import { AddMember } from "./AddMember";

interface SidebarProps {
  user: UserResponseDto | null;
}

export const Sidebar: React.FC<SidebarProps> = ({ user }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [projects, setProjects] = useState<ProjectResponseDto[]>([]);
  const [isLoadingProjects, setIsLoadingProjects] = useState(false);
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false);
  const [projectForAddingMembers, setProjectForAddingMembers] =
    useState<ProjectResponseDto | null>(null);

  const getAvatarBgColor = (index: number) => {
    const variants = [
      "bg-blue-600",
      "bg-emerald-600",
      "bg-purple-600",
      "bg-amber-600",
      "bg-rose-600",
    ];
    return variants[index % variants.length];
  };

  useEffect(() => {
    if (!user) {
      setProjects([]);
      return;
    }

    const fetchUserProjects = async () => {
      setIsLoadingProjects(true);
      try {
        const response = await apiClient.get<ProjectResponseDto[]>("/projects");
        setProjects(response.data);
      } catch (error) {
        console.error("Failed to load projects:", error);
      } finally {
        setIsLoadingProjects(false);
      }
    };

    fetchUserProjects();
  }, [user]);

  const handleProjectCreated = (newProject: ProjectResponseDto) => {
    setProjects((prev) => [...prev, newProject]);
  };

  return (
    <>
      <aside
        className={`bg-[#1a1d20] text-[#deebff] flex flex-col border-r border-[#2c3136] transition-all duration-300 relative ${isCollapsed ? "w-16" : "w-64"}`}
      >
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="absolute -right-3 top-6 bg-[#2c3136] hover:bg-[#3b4248] text-white p-1 rounded-full border border-[#444c54] transition z-50"
        >
          {isCollapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>

        <div
          className={`p-4 flex items-center gap-3 border-b border-[#2c3136] ${isCollapsed ? "justify-center" : ""}`}
        >
          <div className="bg-blue-600 p-1.5 rounded text-white flex-shrink-0">
            <FolderKanban size={20} />
          </div>
          {!isCollapsed && (
            <span className="font-semibold text-lg tracking-wide whitespace-nowrap">
              Project Planner
            </span>
          )}
        </div>

        <div className="flex-1 py-4 overflow-y-auto space-y-6">
          <nav className="px-3 space-y-1">
            <SidebarNavLink
              to="/app/for-you"
              icon={<User size={20} />}
              label="For you"
              isCollapsed={isCollapsed}
            />
            <SidebarNavLink
              to="/app/recent"
              icon={<History size={20} />}
              label="Recent"
              isCollapsed={isCollapsed}
            />
          </nav>

          <div className="px-3">
            <div
              className={`flex items-center justify-between text-[#99a0a8] px-3 mb-2 text-xs font-bold uppercase tracking-wider ${isCollapsed ? "justify-center" : ""}`}
            >
              {!isCollapsed && (
                <>
                  <div className="flex items-center gap-2">
                    <Globe size={16} /> <span>My Projects</span>
                  </div>
                  <button
                    onClick={() => setIsNewProjectOpen(true)}
                    className="hover:text-white transition"
                  >
                    <Plus size={14} />
                  </button>
                </>
              )}
            </div>

            <div className="space-y-1">
              {isLoadingProjects ? (
                <div className="px-3 text-xs text-[#8993a4]">Loading...</div>
              ) : (
                projects.map((project, idx) => (
                  <div
                    key={project.id}
                    className="group relative flex items-center justify-between rounded-md transition-all hover:bg-[#2c3136]"
                  >
                    <NavLink
                      to={`/app/project/${project.id}/summary`}
                      className={({ isActive }) =>
                        `flex-1 flex items-center gap-3 px-3 py-2 font-medium text-sm transition-all ${
                          isActive
                            ? "bg-[#243854] text-[#579dff] border-l-2 border-[#579dff] rounded-l-none"
                            : "text-[#c1c7d0]"
                        }`
                      }
                    >
                      <div
                        className={`w-5 h-5 ${getAvatarBgColor(idx)} rounded flex items-center justify-center font-bold text-[10px] text-white flex-shrink-0`}
                      >
                        {project.key?.substring(0, 3) ?? ""}
                      </div>
                      {!isCollapsed && (
                        <span className="truncate pr-6">{project.name}</span>
                      )}
                    </NavLink>

                    {/* Quick Action Add Member Action Button on Hover */}
                    {!isCollapsed && (
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          setProjectForAddingMembers(project);
                        }}
                        className="absolute right-2 text-[#99a0a8] hover:text-white p-1 rounded opacity-0 group-hover:opacity-100 transition-opacity bg-[#2c3136]"
                        title="Add members"
                      >
                        <UserPlus size={14} />
                      </button>
                    )}
                  </div>
                ))
              )}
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

      {/* Embedded Add Members Overlay Modal Frame portal hook */}
      <AddMember
        project={projectForAddingMembers}
        isOpen={projectForAddingMembers !== null}
        onClose={() => setProjectForAddingMembers(null)}
      />
    </>
  );
};

// Helper component for simple NavLinks
function SidebarNavLink({
  to,
  icon,
  label,
  isCollapsed,
}: {
  to: string;
  icon: React.ReactNode;
  label: string;
  isCollapsed: boolean;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `w-full flex items-center gap-3 px-3 py-2 rounded-md font-medium text-sm transition-all ${
          isActive
            ? "bg-[#2c3136] text-white"
            : "text-[#99a0a8] hover:bg-[#2c3136] hover:text-[#deebff]"
        } ${isCollapsed ? "justify-center" : ""}`
      }
    >
      {icon}
      {!isCollapsed && <span>{label}</span>}
    </NavLink>
  );
}
