import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  Settings, User, Layers, Calendar, Tag, Plus, Link2, 
  Activity, 
  ChevronDown
} from 'lucide-react';
import type { Task } from '../types';

interface IssueDetailProps {
  issue: Task | null;
  onClose: () => void;
}

type ActivityTab = 'All' | 'Comments' | 'History' | 'Work log';

export function IssueDetail({ issue, onClose }: IssueDetailProps) {
  const [open, setOpen] = useState(true);

  const [activeTab, setActiveTab] = useState<ActivityTab>('All');

  useEffect(() => {
    if (!issue) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleEscape);
    };
  }, [issue, onClose]);

  if (!issue) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1000px] h-[90vh] bg-[#16181a] rounded-xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_320px] divide-y md:divide-y-0 md:divide-x divide-[#2c3136]">
          
          <div className="p-8 space-y-8 min-w-0">
            <h2 className="text-2xl font-medium text-[#deebff]">
              {issue.title}
            </h2>

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#deebff]">Description</h3>
              <p className="text-sm text-[#99a0a8] italic bg-[#1d2125] p-3 rounded cursor-pointer hover:bg-[#22272b] transition-colors">
                Add a description...
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#deebff]">Subtasks</h3>
              <button className="flex items-center gap-2 text-sm text-[#99a0a8] hover:bg-[#22272b] py-1.5 px-2 -ml-2 rounded transition-colors w-max">
                <Plus size={16} /> Add subtask
              </button>
            </div>

            <div className="space-y-2">
              <h3 className="text-sm font-semibold text-[#deebff]">Linked work items</h3>
              <button className="flex items-center gap-2 text-sm text-[#99a0a8] hover:bg-[#22272b] py-1.5 px-2 -ml-2 rounded transition-colors w-max">
                <Link2 size={16} /> Add linked work item
              </button>
            </div>

            <div className="pt-4 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#deebff]">Activity</h3>
              </div>
              
              <div className="flex items-center gap-1 text-xs font-medium">
                {(['All', 'Comments', 'History', 'Work log'] as ActivityTab[]).map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-3 py-1.5 rounded transition-all duration-200 ${
                      activeTab === tab 
                        ? 'bg-[#22272b] text-[#deebff] border border-[#454f59]' 
                        : 'text-[#99a0a8] hover:bg-[#22272b] border border-transparent'
                    }`}
                  >
                    {tab}
                  </button>
                ))}
              </div>

              <div className="space-y-6 pt-2">
                
                {(activeTab === 'All' || activeTab === 'History') && (
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1d2125] text-[#99a0a8] flex items-center justify-center shrink-0 border border-[#2c3136]">
                      <User size={16} />
                    </div>
                    <div className="text-sm text-[#99a0a8]">
                      <p><span className="font-medium text-[#deebff]">Henry Tao</span> changed the <span className="font-medium text-[#deebff]">Status</span></p>
                      <p className="text-xs text-[#8c939d] mt-0.5">13 hours ago</p>
                      <div className="mt-2 flex items-center gap-2 text-xs font-mono font-semibold">
                        <span className="bg-[#1d2125] px-2 py-0.5 rounded text-[#99a0a8] border border-[#2c3136]">IN PROGRESS</span>
                        <span>→</span>
                        <span className="bg-[#1d2125] px-2 py-0.5 rounded text-[#99a0a8] border border-[#2c3136]">TO DO</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Mock Item 2: Comment */}
                {(activeTab === 'All' || activeTab === 'Comments') && (
                  <div className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-[#1d2125] text-[#99a0a8] flex items-center justify-center shrink-0 border border-[#2c3136]">
                      <User size={16} />
                    </div>
                    <div className="text-sm w-full">
                      <p className="text-[#99a0a8]"><span className="font-medium text-[#deebff]">Current User</span> added a comment • <span className="text-xs">Just now</span></p>
                      <div className="mt-2 text-[#deebff] bg-[#1d2125] p-3 rounded-md border border-[#2c3136]">
                        Looking into this issue now. Should have an update by tomorrow.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

          </div>

          <div className="p-6 bg-[#16181a] space-y-6 min-w-0">
            <div className="flex items-center justify-between text-xs font-semibold text-[#99a0a8]">
              <span>Details</span>
              <Settings size={14} className="cursor-pointer hover:text-white transition-colors" />
            </div>

            <div className="space-y-4 text-xs">
              <DetailRow label="Assignee" value={issue.assignee?.name || 'Unassigned'} icon={<User size={14} />} />
              <DetailRow label="Priority" value={issue.priority} icon={<div className="w-3 h-3 bg-orange-500 rounded-sm" />} />
              <DetailRow label="Parent" value="None" icon={<Layers size={14} />} />
              <DetailRow label="Due date" value="None" icon={<Calendar size={14} />} />
              {/* Added Labels Field */}
              <DetailRow label="Labels" value="None" icon={<Tag size={14} />} />
              {/* Added Start Date Field */}
              <DetailRow label="Start date" value="None" icon={<Calendar size={14} />} />
              
              <DetailRow label="Sprint" value="Sprint 1" icon={<Activity size={14} />} />
              <DetailRow label="Reporter" value="Current User" icon={<User size={14} />} />
            </div>
            <div className="w-full max-w-md rounded-lg border border-[#2c3136] bg-[#16181a]">
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between px-4 py-3 hover:bg-[#1d2125]"
      >
        <span className="text-sm font-medium text-white">Development</span>
        <ChevronDown
          size={16}
          className={`transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="px-2 pb-2 space-y-1">
          {["Connect development tools", "Open in coding tool", "Create branch", "Create commit"].map(
            (item) => (
              <button
                key={item}
                className="w-full text-left px-3 py-2 rounded-md text-sm text-[#99a0a8] hover:bg-[#22272b] hover:text-white"
              >
                {item}
              </button>
            )
          )}
        </div>
      )}
    </div>
          </div>
          
        </div>
      </div>
    </div>,
    document.body
  );
}

function DetailRow({ label, value, icon }: { label: string, value: string, icon: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[100px_1fr] items-start gap-2 text-[#99a0a8] min-h-[24px]">
      <span className="truncate mt-1">{label}</span>
      <div className="flex items-center gap-2 text-[#deebff] hover:bg-[#22272b] p-1 px-2 -my-1 rounded cursor-pointer transition-colors w-full">
        <span className="shrink-0">{icon}</span> 
        <span className="truncate">{value}</span>
      </div>
    </div>
  );
}