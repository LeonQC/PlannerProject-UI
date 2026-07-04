import { useState, useEffect, useCallback } from "react";
import { Loader2 } from "lucide-react";
import apiClient from "../../services/api";
import { useParams } from "react-router-dom";
import {
  priorityFromValue,
  statusFromValue,
  type Issue,
  type Sprint,
} from "../../types/types";
import { SprintSection } from "./SprintSection";
import {
  DndContext,
  type DragEndEvent,
  type DragStartEvent,
  DragOverlay,
  MouseSensor,
  TouchSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { IssueDetail } from "../Issue/IssueDetail";
import { SprintDetail } from "../Sprint/SprintDetail";

export function Backlog() {
  const [backlogSprints, setBacklogSprints] = useState<Sprint[]>([]);
  const [planningSprints, setPlanningSprints] = useState<Sprint[]>([]);
  const [activeSprints, setActiveSprint] = useState<Sprint[]>([]);
  const [completedSprints, setCompletedSprints] = useState<Sprint[]>([]);
  const [selectedIssue, setSelectedIssue] = useState<Issue | null>(null);
  const [editingSprint, setEditingSprint] = useState<Sprint | null>(null);
  const [editingIssue, setEditingIssue] = useState<Issue | null>(null);

  const [isInitialLoading, setIsInitialLoading] = useState(true);
  const [isLoading, setIsLoading] = useState(true);
  const { projectId } = useParams<{ projectId: string }>();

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

  const updateIssueInSprints = (
    sprints: Sprint[],
    updatedIssue: Issue,
  ): Sprint[] =>
    sprints.map((sprint) => ({
      ...sprint,
      issues:
        sprint.issues?.map((issue) =>
          issue.id === updatedIssue.id ? { ...issue, ...updatedIssue } : issue,
        ) ?? [],
    }));

  const fetchProjectData = useCallback(async () => {
    if (!projectId) return;

    try {
      setIsInitialLoading(true);

      const response = await apiClient.get<Sprint[]>(
        `/sprints/project/${projectId}`,
      );

      const normalizeSprint = (sprint: any) => ({
        ...sprint,
        issues: sprint.issues?.map(normalizeIssue) ?? [],
      });

      const normalized = response.data.map(normalizeSprint);

      setBacklogSprints(normalized.filter((s) => s.status === 0));
      setPlanningSprints(normalized.filter((s) => s.status === 1));
      setActiveSprint(normalized.filter((s) => s.status === 2));
      setCompletedSprints(normalized.filter((s) => s.status === 3));
    } catch (err) {
      console.error("Failed to load sprints", err);
    } finally {
      setIsLoading(false);
      setIsInitialLoading(false);
    }
  }, [projectId]);

  const handleIssueUpdated = useCallback((updatedIssue: Issue) => {
    setSelectedIssue(updatedIssue);
    setBacklogSprints((sprints) => updateIssueInSprints(sprints, updatedIssue));
    setPlanningSprints((sprints) =>
      updateIssueInSprints(sprints, updatedIssue),
    );
    setActiveSprint((sprints) => updateIssueInSprints(sprints, updatedIssue));
    setCompletedSprints((sprints) =>
      updateIssueInSprints(sprints, updatedIssue),
    );
  }, []);

  useEffect(() => {
    fetchProjectData();
  }, [fetchProjectData]);

  const handleCreateSprint = async () => {
    const nextSprintNumber =
      backlogSprints.length +
      planningSprints.length +
      activeSprints.length +
      completedSprints.length;

    const newSprint = {
      projectId: Number(projectId),
      name: `Sprint ${nextSprintNumber}`,
      startDate: new Date().toISOString(),
      endDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      goal: "",
    };

    try {
      await apiClient.post("/sprints", newSprint);
      fetchProjectData();
    } catch (err) {
      console.error("Failed to create sprint", err);
    }
  };

  const handleStartSprint = async (sprintId: number) => {
    try {
      await apiClient.post(`/sprints/${sprintId}/start`);
      fetchProjectData();
    } catch (err) {
      console.error("Failed to start sprint", err);
    }
  };

  const handleCompleteSprint = async (sprintId: number) => {
    try {
      const backlogSprintContainer = backlogSprints[0];
      const targetSprintIdForRollover = backlogSprintContainer?.id;

      const url = targetSprintIdForRollover
        ? `/sprints/${sprintId}/complete?targetSprintIdForRollover=${targetSprintIdForRollover}`
        : `/sprints/${sprintId}/complete`;

      await apiClient.post(url);
      fetchProjectData();
    } catch (err) {
      console.error("Failed to complete sprint", err);
    }
  };

  const handleSaveSprintDetails = async (updatedFields: {
    name: string;
    startDate: string;
    endDate: string;
    goal: string;
  }) => {
    if (!editingSprint) return;
    try {
      await apiClient.put(`/sprints/${editingSprint.id}`, {
        ...editingSprint,
        ...updatedFields,
      });
      await fetchProjectData();
    } catch (err) {
      console.error("Error saving sprint modifications:", err);
    }
  };

  const handleDragStart = (event: DragStartEvent) => {
    const { active } = event;
    const allSprints = [
      ...activeSprints,
      ...planningSprints,
      ...backlogSprints,
      ...completedSprints,
    ];

    const issue = allSprints
      .flatMap((s) => s.issues || [])
      .find((i) => i.id.toString() === active.id.toString());

    if (issue) {
      setEditingIssue(issue);
    }
  };

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event;

    setEditingIssue(null);

    if (!over) return;

    const activeIssueId = active.id;
    const overId = over.id;

    const allSprints = [
      ...activeSprints,
      ...planningSprints,
      ...backlogSprints,
      ...completedSprints,
    ];

    const sourceSprint = allSprints.find((s) =>
      s.issues?.some(
        (issue) => issue.id.toString() === activeIssueId.toString(),
      ),
    );

    const destinationSprint = allSprints.find((s) => {
      const isOverContainer = overId.toString() === `sprint-${s.id}`;
      const isOverIssue = s.issues?.some(
        (issue) => issue.id.toString() === overId.toString(),
      );
      return isOverContainer || isOverIssue;
    });

    if (!sourceSprint || !destinationSprint) return;

    if (sourceSprint.id !== destinationSprint.id) {
      try {
        await apiClient.post(`/issues/${activeIssueId}/move`, {
          targetSprintId: destinationSprint.id,
          targetStatus: null,
        });

        await fetchProjectData();
      } catch (err) {
        console.error("Failed to move issue to new sprint", err);
        fetchProjectData();
      }
    }
  };

  const sensors = useSensors(
    useSensor(MouseSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(TouchSensor, {
      activationConstraint: {
        delay: 250,
        tolerance: 5,
      },
    }),
  );

  if (isLoading || isInitialLoading)
    return (
      <div className="p-10 text-center text-[#99a0a8]">
        <Loader2 className="animate-spin" />
      </div>
    );

  return (
    <div className="w-full h-full flex flex-col bg-[#16181a]">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart} // 5. Added onDragStart hook binding
        onDragEnd={handleDragEnd}
      >
        <div className="p-6 bg-[#16181a] text-[#deebff] min-h-screen flex flex-col gap-8">
          <div className="flex-none">
            <h2 className="text-2xl font-bold">Backlog</h2>
          </div>

          {/* Active Sprints Row */}
          <div className="flex-none flex flex-col gap-4">
            <h3 className="text-xs font-bold text-[#99a0a8] uppercase">
              Active Sprints
            </h3>
            {activeSprints.length > 0 ? (
              activeSprints.map((sprint) => (
                <SprintSection
                  key={sprint.id}
                  title={sprint.name}
                  sprint={sprint}
                  sprintStatus={2}
                  projectId={Number(projectId)}
                  onUpdate={fetchProjectData}
                  onIssueClick={setSelectedIssue}
                  showEditButton={true}
                  headerAction={
                    <button
                      className="text-xs bg-[#2c3136] hover:bg-[#3b4248] text-[#deebff] px-3 py-1 rounded border border-[#444c54] transition"
                      onClick={() => handleCompleteSprint(sprint.id)}
                    >
                      Complete sprint
                    </button>
                  }
                />
              ))
            ) : (
              <div className="p-4 border border-dashed border-[#2c3136] rounded-lg text-sm text-slate-500 italic">
                No active sprints.
              </div>
            )}
          </div>

          {/* Planning Sprints Row */}
          <div className="flex-none flex flex-col gap-4">
            <h3 className="text-xs font-bold text-[#99a0a8] uppercase">
              Planning Sprints
            </h3>
            {planningSprints.map((sprint) => (
              <SprintSection
                key={sprint.id}
                title={sprint.name}
                sprint={sprint}
                sprintStatus={1}
                projectId={Number(projectId)}
                showStartButton={true}
                showEditButton={true}
                onStart={() => handleStartSprint(sprint.id)}
                onUpdate={fetchProjectData}
                onEditSprint={() => setEditingSprint(sprint)}
                onIssueClick={setSelectedIssue}
              />
            ))}
          </div>

          {/* Backlog Items Row */}
          <div className="flex-grow flex flex-col gap-4">
            <h3 className="text-xs font-bold text-[#99a0a8] uppercase">
              Backlog
            </h3>
            {backlogSprints.map((sprint) => (
              <SprintSection
                key={sprint.id}
                title={sprint.name}
                sprint={sprint}
                sprintStatus={0}
                projectId={Number(projectId)}
                onUpdate={fetchProjectData}
                onIssueClick={setSelectedIssue}
                onEditSprint={() => setEditingSprint(sprint)}
                headerAction={
                  <button
                    className="text-xs bg-[#2c3136] hover:bg-[#3b4248] text-[#deebff] px-3 py-1 rounded border border-[#444c54] transition"
                    onClick={handleCreateSprint}
                  >
                    Create sprint
                  </button>
                }
              />
            ))}
          </div>
        </div>

        {/* 6. Dynamic Floating Portal Render Overlay Block */}
        <DragOverlay adjustScale={false}>
          {editingIssue ? (
            <div className="px-4 py-2.5 text-sm text-white bg-[#1d2125] border border-[#454f59] rounded shadow-2xl opacity-95 cursor-grabbing select-none w-full max-w-4xl match-original-card-style">
              {editingIssue.title}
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
      <SprintDetail
        sprint={editingSprint}
        isOpen={editingSprint !== null}
        onClose={() => setEditingSprint(null)}
        onSave={handleSaveSprintDetails}
      />
    </div>
  );
}
