import React, { useState } from 'react';
import { 
  Search, 
  Plus, 
  CheckSquare, 
  AlertCircle,
  Filter
} from 'lucide-react';
import type { ListIssue } from '../types';

// Mock data reflecting a standard project workflow log
const INITIAL_LIST_ISSUES: ListIssue[] = [
  { id: '1', key: 'SCRUM-12', title: 'Setup OAuth2 token refreshing lifecycle hooks', type: 'story', priority: 'highest', status: 'in-progress', assignee: 'Alex Mercer', reporter: 'Sarah Connor', storyPoints: 5 },
  { id: '2', key: 'SCRUM-15', title: 'Fix timezone offset mismatch rendering on Calendar grid', type: 'bug', priority: 'high', status: 'to-do', assignee: 'Jane Doe', reporter: 'Alex Mercer', storyPoints: 3 },
  { id: '3', key: 'SCRUM-16', title: 'Refactor navigation routing links to prevent full page reloads', type: 'task', priority: 'medium', status: 'to-do', assignee: 'Unassigned', reporter: 'Jane Doe', storyPoints: 1 },
  { id: '4', key: 'SCRUM-20', title: 'Create interactive drag-and-drop context wrapper for Kanban cards', type: 'story', priority: 'high', status: 'to-do', assignee: 'Unassigned', reporter: 'Sarah Connor', storyPoints: 8 },
  { id: '5', key: 'SCRUM-24', title: 'Optimize initial SQL index queries for analytics breakdown panels', type: 'task', priority: 'low', status: 'done', assignee: 'Alex Mercer', reporter: 'Alex Mercer', storyPoints: 2 },
];

export function List() {
  const [issues, setIssues] = useState<ListIssue[]>(INITIAL_LIST_ISSUES);
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [newTitle, setNewTitle] = useState('');

  // Form Submission: Quick-add row mechanic
  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newIssue: ListIssue = {
      id: Date.now().toString(),
      key: `SCRUM-${issues.length + 10}`,
      title: newTitle,
      type: 'task',
      priority: 'medium',
      status: 'to-do',
      assignee: 'Unassigned',
      reporter: 'Current User',
      storyPoints: undefined
    };

    setIssues([...issues, newIssue]);
    setNewTitle('');
    setIsCreating(false);
  };

  // Render icons for ticket type categories
  const renderTypeIcon = (type: ListIssue['type']) => {
    switch (type) {
      case 'story': return <span className="text-[12px]" title="Story">📗</span>;
      case 'bug': return <div className="w-3.5 h-3.5 bg-[#ca3521] rounded-sm flex items-center justify-center text-white" title="Bug"><AlertCircle size={10} strokeWidth={3} /></div>;
      case 'task': return <div className="w-3.5 h-3.5 bg-[#4bade8] rounded-sm flex items-center justify-center text-white" title="Task"><CheckSquare size={10} strokeWidth={3} /></div>;
    }
  };

  // Render icons for priorities
  const renderPriorityIcon = (priority: ListIssue['priority']) => {
    switch (priority) {
      case 'highest': return <span className="text-[#ca3521] text-xs font-bold" title="Highest">▲</span>;
      case 'high': return <span className="text-[#ffab00] text-xs font-bold" title="High">▲</span>;
      case 'medium': return <span className="text-[#4bade8] text-xs font-bold" title="Medium">═</span>;
      case 'low': return <span className="text-[#1f845a] text-xs font-bold" title="Low">▼</span>;
    }
  };

  // Filter criteria processing
  const filteredIssues = issues.filter(issue =>
    issue.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    issue.key.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col space-y-4">
      
      {/* --- LIST WORKSPACE HEADER --- */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">List</h2>
          <p className="text-sm text-[#99a0a8]">Search, order, and audit all items within this project space.</p>
        </div>
      </div>

      {/* --- SEARCH FILTER CONTROLS --- */}
      <div className="flex items-center gap-2">
        <div className="relative">
          <Search className="absolute left-2.5 top-2 h-3.5 w-3.5 text-[#99a0a8]" />
          <input 
            type="text" 
            placeholder="Filter list..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="bg-[#22272b] border border-[#454f59] rounded px-3 py-1 pl-8 text-xs focus:outline-none focus:border-blue-500 w-64 text-white placeholder-[#99a0a8]"
          />
        </div>
        <button className="bg-[#22272b] border border-[#454f59] hover:bg-[#2c3136] text-xs px-2.5 py-1 rounded font-medium text-[#99a0a8] flex items-center gap-1.5">
          <Filter size={12} /> Clear Filters
        </button>
      </div>

      {/* --- PRIMARY DATA LIST TABLE --- */}
      <div className="border border-[#2c3136] rounded-lg overflow-hidden bg-[#1d2125]">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse table-fixed min-w-[800px]">
            
            {/* Table Header Fields */}
            <thead>
              <tr className="bg-[#16181a] text-xs font-semibold text-[#99a0a8] border-b border-[#2c3136] h-10 select-none">
                <th className="w-[4%] pl-4">Type</th>
                <th className="w-[12%] px-3">Key</th>
                <th className="w-[42%] px-3">Summary</th>
                <th className="w-[12%] px-3">Status</th>
                <th className="w-[12%] px-3">Assignee</th>
                <th className="w-[12%] px-3">Reporter</th>
                <th className="w-[6%] px-3 text-center">Priority</th>
                <th className="w-[6%] pr-4 text-center">Story Points</th>
              </tr>
            </thead>

            {/* Table Rows Body Content */}
            <tbody className="divide-y divide-[#2c3136]/60 text-sm">
              {filteredIssues.map((issue) => (
                <tr key={issue.id} className="hover:bg-[#22272b]/50 group transition-colors h-11">
                  
                  {/* Type */}
                  <td className="pl-4 align-middle">
                    <div className="flex items-center justify-center w-full">
                      {renderTypeIcon(issue.type)}
                    </div>
                  </td>

                  {/* Key */}
                  <td className="px-3 font-mono text-xs text-[#99a0a8] font-medium tracking-wide align-middle truncate">
                    {issue.key}
                  </td>

                  {/* Title / Summary */}
                  <td className="px-3 text-[#deebff] font-normal group-hover:text-white transition-colors align-middle truncate" title={issue.title}>
                    {issue.title}
                  </td>

                  {/* Status Box */}
                  <td className="px-3 align-middle">
                    <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded tracking-wider whitespace-nowrap ${
                      issue.status === 'done' ? 'bg-[#1f845a]/20 text-[#4ade80] border border-[#1f845a]/30' :
                      issue.status === 'in-progress' ? 'bg-[#0c66e4]/20 text-[#579dff] border border-[#0c66e4]/30' :
                      'bg-[#2c3136] text-[#99a0a8]'
                    }`}>
                      {issue.status === 'done' ? 'Done' : issue.status === 'in-progress' ? 'In Progress' : 'To Do'}
                    </span>
                  </td>

                  {/* Assignee */}
                  <td className="px-3 text-[#deebff] align-middle truncate">
                    {issue.assignee === 'Unassigned' ? (
                      <span className="text-[#5e6c84] italic">Unassigned</span>
                    ) : (
                      issue.assignee
                    )}
                  </td>

                  {/* Reporter */}
                  <td className="px-3 text-[#deebff] align-middle truncate">
                    {issue.reporter}
                  </td>

                  {/* Priority */}
                  <td className="px-3 align-middle">
                    <div className="flex items-center justify-center w-full">
                      {renderPriorityIcon(issue.priority)}
                    </div>
                  </td>

                  {/* Story Points Weights */}
                  <td className="pr-4 align-middle">
                    <div className="flex items-center justify-center w-full">
                      {issue.storyPoints !== undefined ? (
                        <span className="bg-[#22272b] text-[#99a0a8] text-xs px-2 py-0.5 rounded-full font-bold border border-[#2c3136]">
                          {issue.storyPoints}
                        </span>
                      ) : (
                        <span className="text-gray-600 font-mono">-</span>
                      )}
                    </div>
                  </td>

                </tr>
              ))}

              {/* Inline Row Item Creation Block */}
              <tr className="bg-[#1d2125]">
                <td colSpan={8} className="p-0">
                  {isCreating ? (
                    <form onSubmit={handleCreateIssue} className="flex items-center w-full h-11 px-4 gap-2 bg-[#22272b]">
                      <span className="text-xs text-gray-500 font-mono select-none">🆕</span>
                      <input 
                        type="text" 
                        autoFocus
                        placeholder="What needs to be done?" 
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                        className="bg-transparent border-none text-sm text-white focus:outline-none flex-1 placeholder-gray-500"
                      />
                      <button type="submit" className="text-xs bg-[#0c66e4] hover:bg-[#0055cc] text-white font-semibold px-2.5 py-1 rounded">Save</button>
                      <button type="button" onClick={() => setIsCreating(false)} className="text-xs text-[#99a0a8] hover:text-white px-2 py-1">Cancel</button>
                    </form>
                  ) : (
                    <div 
                      onClick={() => setIsCreating(true)}
                      className="flex items-center gap-2 px-4 h-11 text-xs text-[#99a0a8] hover:bg-[#22272b]/50 cursor-pointer transition-colors select-none font-medium w-full"
                    >
                      <Plus size={14} /> <span>Create item</span>
                    </div>
                  )}
                </td>
              </tr>

            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}