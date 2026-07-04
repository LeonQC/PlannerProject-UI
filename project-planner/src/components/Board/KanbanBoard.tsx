import { useState, useEffect, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  DndContext,
  closestCorners,
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay,
} from "@dnd-kit/core";
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import { Loader2 } from "lucide-react";
import apiClient from "../../services/api";
import {
  priorityFromValue,
  STATUS,
  statusFromValue,
  statusToValue,
  type Issue,
  type Sprint,
  type StatusKey,
} from "../../types/types";
import KanbanColumn from "./KanbanColumn";
import { IssueDetail } from "../Issue/IssueDetail";

export function KanbanBoard() {
  const { projectId } = useParams<{ projectId: string }>();

  const [issues, setIssues] = useState<Issue[]>([]);
  const [boardName, setBoardName] = useState("Active Items");
  const [draggedIssueId, setDraggedIssueId] = useState<number | null>(null);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const columns: { id: StatusKey; title: string }[] = [
    { id: "TO_DO", title: "To Do" },
    { id: "IN_PROGRESS", title: "In Progress" },
    { id: "DONE", title: "Done" },
  ];

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: { distance: 8 },
    }),
  );

  const normalizeIssue = (issue: any) => ({
    ...issue,
    status:
      typeof issue.status === "number"
        ? statusFromValue[issue.status as keyof typeof statusFromValue]
        : issue.status,
    priority:
      typeof issue.priority === "number"
        ? priorityFromValue[issue.priority as keyof typeof priorityFromValue]
        : issue.priority,
  });

  const fetchActiveSprintIssues = useCallback(async () => {
    if (!projectId) return;

    try {
      setIsLoading(true);

      const response = await apiClient.get<Sprint[]>(
        `/sprints/project/${projectId}`,
      );

      const activeSprints = response.data.filter((s) => s.status === 2);

      if (activeSprints.length === 0) {
        setBoardName("No Active Sprint");
        setIssues([]);
        return;
      }

      const allIssues = activeSprints.flatMap((s) => s.issues ?? []);

      const normalizedIssues = allIssues.map(normalizeIssue);

      setIssues(normalizedIssues);
    } catch (err) {
      console.error("Failed to load kanban issues:", err);
    } finally {
      setIsLoading(false);
    }
  }, [projectId]);

  useEffect(() => {
    fetchActiveSprintIssues();
  }, [fetchActiveSprintIssues]);

  const handleIssueUpdated = useCallback((updatedIssue: Issue) => {
    setSelectedIssue(updatedIssue);
    setIssues((currentIssues) =>
      currentIssues.map((issue) =>
        issue.id === updatedIssue.id ? { ...issue, ...updatedIssue } : issue,
      ),
    );
  }, []);

  function handleDragEnd(event: DragEndEvent) {
    setDraggedIssueId(null);

    const { active, over } = event;
    if (!over) return;

    const activeId = Number(active.id);
    const overId = over.id;

    const activeIssue = issues.find((i) => i.id === activeId);
    if (!activeIssue) return;

    const columnKeys = Object.keys(STATUS) as StatusKey[];

    let nextIssues = [...issues];
    let updatedIssue: Issue = activeIssue;

    const activeIndex = nextIssues.findIndex((i) => i.id === activeId);
    if (activeIndex === -1) return;

    if (
      typeof overId === "string" &&
      columnKeys.includes(overId as StatusKey)
    ) {
      const newStatus = overId as StatusKey;

      updatedIssue = {
        ...activeIssue,
        status: newStatus,
      };

      nextIssues[activeIndex] = updatedIssue;
    } else {
      const overIssue = issues.find((i) => i.id === Number(overId));
      if (!overIssue) return;

      const overIndex = issues.findIndex((i) => i.id === Number(overId));

      if (activeIssue.status === overIssue.status) {
        nextIssues = arrayMove(nextIssues, activeIndex, overIndex);
        updatedIssue = nextIssues[activeIndex];
      } else {
        updatedIssue = {
          ...activeIssue,
          status: overIssue.status,
        };

        nextIssues[activeIndex] = updatedIssue;
      }
    }
    setIssues(nextIssues);

    if (selectedIssue?.id === activeId) {
      setSelectedIssue(updatedIssue);
    }
    apiClient
      .post(`/issues/${activeId}/move`, {
        targetStatus: statusToValue[updatedIssue.status],
        rowVersion: updatedIssue.rowVersion ?? 0,
      })
      .catch((err) => {
        console.error("Move failed:", err);
      });
  }

  if (isLoading) {
    return (
      <div className="w-full h-full flex items-center justify-center text-[#99a0a8] bg-[#16181a]">
        <Loader2 className="animate-spin w-7 h-7" />
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-[#16181a]">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCorners}
        onDragStart={(e) => setDraggedIssueId(Number(e.active.id))}
        onDragCancel={() => setDraggedIssueId(null)}
        onDragEnd={handleDragEnd}
      >
        <header className="pb-3">
          <h1 className="text-lg font-semibold text-[#deebff]">{boardName}</h1>
        </header>

        <div className="flex-1 overflow-x-auto pb-2">
          <div className="flex min-w-[760px] items-start gap-3 h-full">
            {columns.map((col) => (
              <SortableContext
                key={col.id}
                items={issues
                  .filter((i) => i.status === col.id)
                  .map((i) => i.id)}
                strategy={verticalListSortingStrategy}
              >
                <KanbanColumn
                  title={col.title}
                  status={col.id}
                  issues={issues.filter((i) => i.status === col.id)}
                  onIssueClick={(issue) => setSelectedIssue(issue)}
                  selectedIssueId={selectedIssue?.id}
                />
              </SortableContext>
            ))}
          </div>
        </div>

        <DragOverlay>
          {draggedIssueId ? (
            <div className="bg-[#22252a] p-2.5 rounded border border-[#579dff] shadow-lg opacity-90 w-64 text-sm text-[#deebff]">
              {issues.find((i) => i.id === draggedIssueId)?.title}
            </div>
          ) : null}
        </DragOverlay>
      </DndContext>

      {selectedIssue && (
        <IssueDetail
          issue={selectedIssue}
          onClose={() => setSelectedIssue(null)}
          onUpdateIssue={handleIssueUpdated}
        />
      )}
    </div>
  );
}
