export type ColumnStatus = 'TO_DO' | 'IN_PROGRESS' | 'DONE';
export type Priority = 'Low' | 'Medium' | 'High';

export interface Task {
  id: string;
  key: string;
  title: string;
  description: string;
  status: ColumnStatus;
  priority: Priority;
  assignee?: {
    name: string;
    avatarUrl?: string;
  };
}

export interface Column {
  id: ColumnStatus;
  title: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  color?: string; 
}

export interface BacklogIssue {
  id: string;
  key: string;
  title: string;
  type: 'story' | 'bug' | 'task';
  priority: 'highest' | 'high' | 'medium' | 'low';
  status: 'to-do' | 'in-progress' | 'done';
  storyPoints?: number;
  assigneeInitials?: string;
  assigneeBg?: string;
}

export interface ListIssue {
  id: string;
  key: string;
  title: string;
  type: 'story' | 'bug' | 'task';
  priority: 'highest' | 'high' | 'medium' | 'low';
  status: 'to-do' | 'in-progress' | 'done';
  assignee: string;
  reporter: string;
  storyPoints?: number;
}

export interface Repository {
  id: string;
  name: string;
  url: string;
  branchesCount: number;
  commitsCount: number;
  pullRequests: {
    id: string;
    title: string;
    status: 'OPEN' | 'MERGED' | 'DECLINED';
    branchFrom: string;
    branchTo: string;
    author: string;
    issueKey: string;
  }[];
}

export interface ArchivedIssue {
  id: string;
  key: string;
  title: string;
  type: 'story' | 'bug' | 'task';
  archivedAt: string;
  archivedBy: string;
  originalStatus: 'to-do' | 'in-progress' | 'done';
}