import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  priorityFromValue,
  priorityToValue,
  statusFromValue,
  statusToValue,
  type Issue,
} from "../../types/types";
import apiClient from "../../services/api";

import { IssueHeader } from "./IssueHeader";
import { IssueDescription } from "./IssueDescription";
import { IssueStatusDropdown } from "./IssueStatusDropdown";
import { IssueDetailsSidebar } from "./IssueDetailsSidebar";
import { LoadingOverlay } from "../LoadingOverlay";
import { IssueSubtasksAndLinks } from "./IssueSubtasksAndLinks";
import { IssueAttachments } from "./IssueAttachments";
import { IssueActivity } from "./IssueActivity";

interface IssueDetailProps {
  issue: { id: number; title: string; [key: string]: any } | null;
  onClose: () => void;
  onUpdateIssue?: (updatedIssue: Issue) => void;
}

const normalizeIssue = (data: any): Issue => {
  const status = data.status ?? data.Status;
  const priority = data.priority ?? data.Priority;
  const assigneeId = data.assigneeId ?? data.AssigneeId;
  const reporterId = data.reporterId ?? data.ReporterId;

  return {
    ...data,
    type: data.type ?? data.issueType ?? data.IssueType,
    status:
      typeof status === "number"
        ? statusFromValue[status as keyof typeof statusFromValue]
        : status,
    priority:
      typeof priority === "number"
        ? priorityFromValue[priority as keyof typeof priorityFromValue]
        : priority,
    assigneeId:
      assigneeId ?? data.assignee?.id ?? data.assignee?.userId ?? null,
    reporterId:
      reporterId ?? data.reporter?.id ?? data.reporter?.userId ?? null,
    sprintId: data.sprintId ?? data.SprintId ?? null,
    parentIssueId: data.parentIssueId ?? data.ParentIssueId ?? null,
    rowVersion: data.rowVersion ?? data.RowVersion,
  };
};

const toApiEnumValue = <T extends Record<string, number>>(
  value: string | number | null | undefined,
  valueMap: T,
) => {
  if (typeof value === "string") {
    return valueMap[value as keyof T] ?? null;
  }

  return value ?? null;
};

const toIssueDateValue = (value: string | null | undefined) => {
  if (!value) return null;

  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : date.toISOString();
};

const buildIssueUpdatePayload = (issue: Issue, updates: Partial<Issue>) => {
  const updatedIssue = { ...issue, ...updates };
  const hasUpdate = (field: keyof Issue) =>
    Object.prototype.hasOwnProperty.call(updates, field);
  const assigneeId = updatedIssue.assignee?.id ?? updatedIssue.assignee?.userId;
  const reporterId = updatedIssue.reporter?.id ?? updatedIssue.reporter?.userId;

  return {
    title: updatedIssue.title ?? "",
    description: updatedIssue.description ?? "",
    type: updatedIssue.type ?? null,
    status: toApiEnumValue(updatedIssue.status, statusToValue),
    priority: toApiEnumValue(updatedIssue.priority, priorityToValue),
    assigneeId: hasUpdate("assigneeId")
      ? updatedIssue.assigneeId
      : (updatedIssue.assigneeId ?? assigneeId ?? null),
    reporterId: hasUpdate("reporterId")
      ? updatedIssue.reporterId
      : (updatedIssue.reporterId ?? reporterId ?? null),
    sprintId: updatedIssue.sprintId ?? null,
    parentIssueId: updatedIssue.parentIssueId ?? null,
    storyPoints: updatedIssue.storyPoints ?? 0,
    startDate: toIssueDateValue(updatedIssue.startDate),
    dueDate: toIssueDateValue(updatedIssue.dueDate),
    labels: updatedIssue.labels ?? [],
    rowVersion: issue.rowVersion,
  };
};

export function IssueDetail({
  issue: initialIssue,
  onClose,
  onUpdateIssue,
}: IssueDetailProps) {
  const [issue, setIssue] = useState<Issue | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (!initialIssue?.id) return;

    const fetchIssue = async () => {
      try {
        setIsLoading(true);

        const { data } = await apiClient.get<any>(`/issues/${initialIssue.id}`);

        setIssue(normalizeIssue(data));
      } catch (err) {
        console.error("Failed to load issue details", err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchIssue();
  }, [initialIssue?.id]);

  const handleUpdate = async (updatedFields: Partial<Issue>) => {
    if (!issue) return;
    const previousIssue = issue;
    const optimisticIssue = normalizeIssue({ ...issue, ...updatedFields });
    const hasUpdate = (field: keyof Issue) =>
      Object.prototype.hasOwnProperty.call(updatedFields, field);

    setIssue(optimisticIssue);
    onUpdateIssue?.(optimisticIssue);

    try {
      const { data } = await apiClient.put<any>(
        `/issues/${issue.id}`,
        buildIssueUpdatePayload(issue, updatedFields),
      );

      const responseIssue = normalizeIssue({ ...optimisticIssue, ...data });
      const normalizedIssue = normalizeIssue({
        ...responseIssue,
        ...(hasUpdate("assigneeId")
          ? {
              assigneeId: updatedFields.assigneeId,
              assignee: updatedFields.assignee ?? null,
            }
          : {}),
        ...(hasUpdate("reporterId")
          ? {
              reporterId: updatedFields.reporterId,
              reporter: updatedFields.reporter ?? null,
            }
          : {}),
        rowVersion: responseIssue.rowVersion,
      });
      setIssue(normalizedIssue);
      onUpdateIssue?.(normalizedIssue);
    } catch (err) {
      setIssue(previousIssue);
      onUpdateIssue?.(previousIssue);
      console.error("Error saving updates:", err);
    }
  };

  if (!initialIssue) return null;
  if (isLoading || !issue) return <LoadingOverlay />;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[920px] h-[84vh] bg-[#16181a] rounded-lg shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-1 overflow-y-auto flex flex-col md:grid md:grid-cols-[minmax(0,1fr)_310px] divide-y md:divide-y-0 md:divide-x divide-[#2c3136]">
          <div className="p-6 space-y-5 min-w-0">
            <div className="pb-3 border-b border-[#2c3136]/40">
              <IssueHeader
                issue={issue}
                onSaveTitle={(title) => handleUpdate({ title })}
              />
            </div>

            <IssueDescription
              issue={issue}
              onSaveSuccess={(newDescription) =>
                handleUpdate({ description: newDescription })
              }
            />

            <IssueAttachments />

            <IssueSubtasksAndLinks />

            <IssueActivity issueId={issue.id} />
          </div>

          <div className="p-5 bg-[#16181a] space-y-4 min-w-0">
            <IssueStatusDropdown
              issue={issue}
              onStatusChange={(status) => handleUpdate({ status: status })}
            />
            <IssueDetailsSidebar issue={issue} onUpdate={handleUpdate} />
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
