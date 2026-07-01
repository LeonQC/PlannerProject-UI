import React, { useState, useRef } from 'react';
import { 
  ChevronDown, 
  ChevronRight, 
  CheckSquare,
  AlertCircle
} from 'lucide-react';
import type { BacklogIssue } from '../types';

const INITIAL_SPRINT_ISSUES: BacklogIssue[] = [
  { id: '1', key: 'SCRUM-12', title: 'Setup OAuth2 token refreshing lifecycle hooks', type: 'story', priority: 'highest', status: 'in-progress', storyPoints: 5, assigneeInitials: 'AM', assigneeBg: 'bg-emerald-700' },
  { id: '2', key: 'SCRUM-15', title: 'Fix timezone offset mismatch rendering on Calendar grid', type: 'bug', priority: 'high', status: 'to-do', storyPoints: 3, assigneeInitials: 'JD', assigneeBg: 'bg-blue-700' },
  { id: '3', key: 'SCRUM-16', title: 'Refactor navigation routing links to prevent full page reloads', type: 'task', priority: 'medium', status: 'to-do', storyPoints: 1 },
];

const INITIAL_BACKLOG_POOL: BacklogIssue[] = [
  { id: '4', key: 'SCRUM-20', title: 'Create interactive drag-and-drop context wrapper for Kanban cards', type: 'story', priority: 'high', status: 'to-do', storyPoints: 8 },
  { id: '5', key: 'SCRUM-21', title: 'Dark mode CSS scrollbar styling refinement across Windows browsers', type: 'task', priority: 'low', status: 'to-do', storyPoints: 2 },
  { id: '6', key: 'SCRUM-22', title: 'Production Crash: API Gateway connection timeout failures under peak load', type: 'bug', priority: 'highest', status: 'to-do', storyPoints: 13, assigneeInitials: 'TH', assigneeBg: 'bg-amber-600' },
];

export function Backlog() {
  const [sprintIssues, setSprintIssues] = useState<BacklogIssue[]>(INITIAL_SPRINT_ISSUES);
  const [backlogIssues, setBacklogIssues] = useState<BacklogIssue[]>(INITIAL_BACKLOG_POOL);
  
  const [isSprintOpen, setIsSprintOpen] = useState(true);
  const [isBacklogOpen, setIsBacklogOpen] = useState(true);

  // 1. Ref to track the ID and original source of the item being dragged
  const draggedIssueId = useRef<string | null>(null);

  // 2. Lifecycle triggers when dragging starts
  const handleDragStart = (id: string) => {
    draggedIssueId.current = id;
  };

  // 3. Allows container boxes to accept drop actions
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Crucial: HTML5 blocks drops unless this is called
  };

  // 4. Handle dropping into a specific target list ('sprint' or 'backlog')
  const handleDrop = (targetContainer: 'sprint' | 'backlog') => {
    const issueId = draggedIssueId.current;
    if (!issueId) return;

    // Find the issue in either list
    const allIssues = [...sprintIssues, ...backlogIssues];
    const issueToMove = allIssues.find(item => item.id === issueId);

    if (!issueToMove) return;

    // Remove from both pools first to clear positioning
    const filteredSprint = sprintIssues.filter(item => item.id !== issueId);
    const filteredBacklog = backlogIssues.filter(item => item.id !== issueId);

    if (targetContainer === 'sprint') {
      setSprintIssues([...filteredSprint, issueToMove]);
      setBacklogIssues(filteredBacklog);
    } else {
      setBacklogIssues([...filteredBacklog, issueToMove]);
      setSprintIssues(filteredSprint);
    }

    draggedIssueId.current = null; // Reset track pointer
  };

  // Helpers for Icons
  const renderTypeIcon = (type: BacklogIssue['type']) => {
    switch (type) {
      case 'story': return <div className="w-3.5 h-3.5 bg-[#0c66e4] rounded-sm flex items-center justify-center text-[9px] font-bold text-white shadow">📗</div>;
      case 'bug': return <div className="w-3.5 h-3.5 bg-[#ca3521] rounded-sm flex items-center justify-center text-white"><AlertCircle size={10} strokeWidth={3} /></div>;
      case 'task': return <div className="w-3.5 h-3.5 bg-[#4bade8] rounded-sm flex items-center justify-center text-white"><CheckSquare size={10} strokeWidth={3} /></div>;
    }
  };

  const renderPriority = (priority: BacklogIssue['priority']) => {
    switch (priority) {
      case 'highest': return <span className="text-[#ca3521] font-bold">▲</span>;
      case 'high': return <span className="text-[#ffab00] font-bold">▲</span>;
      case 'medium': return <span className="text-[#4bade8] font-bold">═</span>;
      case 'low': return <span className="text-[#1f845a] font-bold">▼</span>;
    }
  };

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col space-y-4">
      
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Backlog</h2>
          <p className="text-sm text-[#99a0a8]">Plan sprints, order upcoming work items, and assign weights.</p>
        </div>
      </div>

      {/* ================= SPRINT 2 SECTION ================= */}
      <div 
        className="border border-[#2c3136] bg-[#1d2125] rounded-lg overflow-hidden shadow-md"
        onDragOver={handleDragOver}
        onDrop={() => handleDrop('sprint')}
      >
        <div className="p-3 bg-[#16181a] border-b border-[#2c3136] flex items-center justify-between select-none">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsSprintOpen(!isSprintOpen)}>
            {isSprintOpen ? <ChevronDown size={16} className="text-[#99a0a8]" /> : <ChevronRight size={16} className="text-[#99a0a8]" />}
            <span className="font-semibold text-sm text-white">SCRUM Sprint 2</span>
            <span className="text-xs text-[#99a0a8]">({sprintIssues.length} issues)</span>
          </div>
          <div className="flex items-center gap-3">
            <button className="bg-[#22272b] border border-[#454f59] text-xs px-3 py-1 rounded font-semibold text-white hover:bg-[#2c3136]">
              Complete Sprint
            </button>
          </div>
        </div>

        {isSprintOpen && (
          <div className="divide-y divide-[#2c3136]/60 bg-[#1d2125] min-h-[50px] pb-2">
            {sprintIssues.length === 0 ? (
              <div className="p-4 text-center text-xs text-[#99a0a8] italic">Sprint is empty. Drag items here.</div>
            ) : (
              sprintIssues.map(issue => (
                <IssueRow 
                  key={issue.id} 
                  issue={issue} 
                  renderTypeIcon={renderTypeIcon} 
                  renderPriority={renderPriority}
                  onDragStart={handleDragStart}
                />
              ))
            )}
          </div>
        )}
      </div>

      {/* ================= BACKLOG MASTER POOL SECTION ================= */}
      <div 
        className="border border-[#2c3136] bg-[#1d2125] rounded-lg overflow-hidden shadow-md"
        onDragOver={handleDragOver}
        onDrop={() => handleDrop('backlog')}
      >
        <div className="p-3 bg-[#16181a] border-b border-[#2c3136] flex items-center justify-between select-none">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setIsBacklogOpen(!isBacklogOpen)}>
            {isBacklogOpen ? <ChevronDown size={16} className="text-[#99a0a8]" /> : <ChevronRight size={16} className="text-[#99a0a8]" />}
            <span className="font-semibold text-sm text-white">Backlog</span>
            <span className="text-xs text-[#99a0a8]">({backlogIssues.length} issues)</span>
          </div>
        </div>

        {isBacklogOpen && (
          <div className="divide-y divide-[#2c3136]/60 bg-[#1d2125] min-h-[50px] pb-2">
            {backlogIssues.length === 0 ? (
              <div className="p-4 text-center text-xs text-[#99a0a8] italic">Backlog is empty.</div>
            ) : (
              backlogIssues.map(issue => (
                <IssueRow 
                  key={issue.id} 
                  issue={issue} 
                  renderTypeIcon={renderTypeIcon} 
                  renderPriority={renderPriority}
                  onDragStart={handleDragStart}
                />
              ))
            )}
          </div>
        )}
      </div>

    </div>
  );
}

/* ================= ROW COMPONENT WITH DRAG LISTENERS ================= */
interface IssueRowProps {
  issue: BacklogIssue;
  renderTypeIcon: (type: BacklogIssue['type']) => React.ReactNode;
  renderPriority: (priority: BacklogIssue['priority']) => React.ReactNode;
  onDragStart: (id: string) => void;
}

function IssueRow({ issue, renderTypeIcon, renderPriority, onDragStart }: IssueRowProps) {
  return (
    <div 
      draggable // Enables HTML5 dragging mechanics
      onDragStart={() => onDragStart(issue.id)}
      className="flex items-center justify-between px-4 py-2 hover:bg-[#22272b] border-l-2 border-transparent hover:border-blue-500 transition-all select-none group cursor-grab active:cursor-grabbing bg-[#1d2125]"
    >
      <div className="flex items-center gap-3 min-w-0 flex-1">
        {renderTypeIcon(issue.type)}
        <span className="text-xs font-mono text-[#99a0a8] tracking-wide shrink-0">{issue.key}</span>
        <span className="text-sm text-[#deebff] truncate pr-4 group-hover:text-white">{issue.title}</span>
      </div>

      <div className="flex items-center gap-4 shrink-0">
        <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded ${
          issue.status === 'in-progress' ? 'bg-[#0c66e4]/20 text-[#579dff]' : 'bg-[#2c3136] text-[#99a0a8]'
        }`}>
          {issue.status === 'in-progress' ? 'In Progress' : 'To Do'}
        </span>

        <div className="w-4 h-4 text-xs flex items-center justify-center">
          {renderPriority(issue.priority)}
        </div>

        {issue.storyPoints !== undefined && (
          <span className="bg-[#22272b] text-[#99a0a8] text-xs px-2 py-0.5 rounded-full font-bold">
            {issue.storyPoints}
          </span>
        )}
      </div>
    </div>
  );
}