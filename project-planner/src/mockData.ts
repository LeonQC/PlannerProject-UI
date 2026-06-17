import type { Task, Column } from './types';

export const INITIAL_COLUMNS: Column[] = [
  { id: 'TO_DO', title: 'To Do' },
  { id: 'IN_PROGRESS', title: 'In Progress' },
  { id: 'DONE', title: 'Done' }
];

export const INITIAL_TASKS: Task[] = [
  {
    id: 'task-unique-id-1', // Hidden unique identifier for React map keys or DB sync
    key: 'KAN-1',           // User-visible project issue key
    title: 'Configure .NET CORS policies',
    description: 'Allow frontend to communicate with localhost API origins securely.',
    status: 'TO_DO',
    priority: 'High',
    assignee: { name: 'Henry' }
  },
  {
    id: 'task-unique-id-2',
    key: 'KAN-2',
    title: 'Design Jira Sidebar layout',
    description: 'Build a collapsible navigation bar matching the Atlassian design guidelines.',
    status: 'IN_PROGRESS',
    priority: 'Medium',
    assignee: { name: 'Henry' }
  },
  {
    id: 'task-unique-id-3',
    key: 'KAN-3',
    title: 'Initialize Vite React project',
    description: 'Scaffold project with TypeScript, Tailwind CSS, and remove legacy CRA setup.',
    status: 'DONE',
    priority: 'Low'
    // Note: If 'assignee' is optional, make sure it's marked as assignee?: { name: string } in types.ts
  }
];