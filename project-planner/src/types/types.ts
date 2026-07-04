export const STATUS = {
  TO_DO: {
    value: 0,
    label: "TO DO",
    color: "bg-[#2c3136] text-[#99a0a8]",
  },
  IN_PROGRESS: {
    value: 1,
    label: "IN PROGRESS",
    color: "bg-[#0747a6] text-white",
  },
  DONE: {
    value: 2,
    label: "DONE",
    color: "bg-[#00875a] text-white",
  },
} as const;

export const statusFromValue = {
  0: "TO_DO",
  1: "IN_PROGRESS",
  2: "DONE",
} as const;

export const statusToValue = {
  TO_DO: 0,
  IN_PROGRESS: 1,
  DONE: 2,
} as const;

export type StatusKey = (typeof statusFromValue)[keyof typeof statusFromValue];

export const PRIORITY = {
  LOW: { value: 0, label: "LOW", colorClass: "text-gray-400" },
  MEDIUM: { value: 1, label: "MEDIUM", colorClass: "text-yellow-400" },
  HIGH: { value: 2, label: "HIGH", colorClass: "text-red-500" },
} as const;

export const priorityFromValue = {
  0: "LOW",
  1: "MEDIUM",
  2: "HIGH",
} as const;

export const priorityToValue = {
  LOW: 0,
  MEDIUM: 1,
  HIGH: 2,
} as const;

export type PriorityKey =
  (typeof priorityFromValue)[keyof typeof priorityFromValue];

export interface ProjectMemberDto {
  userId: number;
  username: string;
  projectId: number;
  role: number;
  joinedAt: Date;
}

export interface Sprint {
  id: number;
  name: string;
  status: number;
  startDate: string;
  endDate: string;
  goal: string;
  issues: Issue[];
}

export interface Issue {
  id: number;
  key: string;
  title: string;
  description: string;

  type?: number | string | null;
  status: StatusKey;
  priority: PriorityKey;

  assignee?: {
    name?: string;
    username?: string;
    id?: number;
    userId?: number;
  } | null;
  assigneeId?: number | null;

  reporter?: {
    name?: string;
    username?: string;
    id?: number;
    userId?: number;
  } | null;
  reporterId?: number | null;

  sprintId?: number | null;
  parentIssueId?: number | null;
  storyPoints?: number | null;
  startDate?: string | null;
  dueDate?: string | null;
  labels?: string[] | null;

  rowVersion: number;
}

export interface Column {
  id: StatusKey;
  title: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startDate: Date;
  endDate: Date;
  color?: string;
}

export interface ListIssue {
  id: string;
  key: string;
  title: string;
  type: "story" | "bug" | "task";
  priority: "highest" | "high" | "medium" | "low";
  status: "to-do" | "in-progress" | "done";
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
    status: "OPEN" | "MERGED" | "DECLINED";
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
  type: "story" | "bug" | "task";
  archivedAt: string;
  archivedBy: string;
  originalStatus: "to-do" | "in-progress" | "done";
}

export interface IssueComment {
  id?: number;
  commentId?: number;
  authorId: number;
  body: string;
  createdAt?: string;
  updatedAt?: string;
  author?: {
    id?: number;
    username?: string;
    name?: string;
  };
  authorName?: string;
  username?: string;
}

export interface IssueHistoryEntry {
  id: number;
  issueId: number;
  field: string;
  oldValue: string | null;
  newValue: string | null;
  changedByUserId: number;
  changedAt: string;
}

export interface UnifiedTimelineItem {
  id: string;
  type: "comment" | "history";
  timestamp: string;
  rawItem: IssueComment | IssueHistoryEntry;
}

export const formatActivityDate = (dateValue?: string) => {
  if (!dateValue) return "";
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return "";

  return date.toLocaleString([], {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
};
