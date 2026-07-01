import { useState } from 'react';
import { IssueDetail } from './IssueDetail';
import { 
  DndContext, 
  closestCorners, 
  type DragEndEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverlay
} from '@dnd-kit/core';
import { arrayMove, SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import KanbanColumn from './KanbanColumn';
import { INITIAL_COLUMNS, INITIAL_TASKS } from '../mockData';
import type { Task, ColumnStatus } from '../types';

export const KanbanBoard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(INITIAL_TASKS);
  const [draggedTaskId, setDraggedTaskId] = useState<string | null>(null);
  
  // State to track the active task loaded into the modal
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  // Helps differentiate between clicking a button and dragging
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  function handleDragEnd(event: DragEndEvent) {
    setDraggedTaskId(null);
    const { active, over } = event;
    if (!over) return;

    const activeId = active.id as string;
    const overId = over.id as string;

    const activeTask = tasks.find(t => t.id === activeId);
    if (!activeTask) return;

    setTasks((prev) => {
      const activeIndex = prev.findIndex(t => t.id === activeId);
      if (activeIndex === -1) return prev;

      const columnIds = INITIAL_COLUMNS.map(c => c.id) as ColumnStatus[];
      const isDroppedOnColumn = columnIds.includes(overId as ColumnStatus);
      
      if (isDroppedOnColumn) {
        const updatedTasks = [...prev];
        updatedTasks[activeIndex] = { ...activeTask, status: overId as ColumnStatus };
        
        // Dynamic Sync: Keep modal content up to date if the active task moves columns
        if (selectedTask?.id === activeId) {
          setSelectedTask(updatedTasks[activeIndex]);
        }
        return updatedTasks;
      }

      const overTask = prev.find(t => t.id === overId);
      if (overTask) {
        const overIndex = prev.findIndex(t => t.id === overId);
        
        if (activeTask.status === overTask.status) {
          return arrayMove(prev, activeIndex, overIndex);
        }
        
        const updatedTasks = [...prev];
        updatedTasks[activeIndex] = { ...activeTask, status: overTask.status };

        if (selectedTask?.id === activeId) {
          setSelectedTask(updatedTasks[activeIndex]);
        }
        return updatedTasks;
      }

      return prev;
    });
  }

  return (
    <div className="w-full h-full flex flex-col overflow-hidden bg-[#16181a]">
      
      {/* Active Board Space Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        <DndContext 
          sensors={sensors} 
          collisionDetection={closestCorners} 
          onDragStart={(event) => setDraggedTaskId(event.active.id as string)}
          onDragCancel={() => setDraggedTaskId(null)}
          onDragEnd={handleDragEnd}
        >
          <div className="flex-1 flex flex-col overflow-hidden">
            <header className="px-6 py-4">
              <h1 className="text-xl font-semibold text-[#deebff]">Sprint 1</h1>
            </header>

            <div className="flex-1 overflow-x-auto px-6 pb-6 custom-scrollbar">
              <div className="flex gap-4 h-full items-start">
                {INITIAL_COLUMNS.map((col) => (
                  <SortableContext 
                    key={col.id} 
                    items={tasks.filter(t => t.status === col.id).map(t => t.id)}
                    strategy={verticalListSortingStrategy}
                  >
                    <KanbanColumn 
                      title={col.title}
                      status={col.id}
                      tasks={tasks.filter(t => t.status === col.id)}
                      onTaskClick={(task: Task) => setSelectedTask(task)}
                      selectedTaskId={selectedTask?.id}
                    />
                  </SortableContext>
                ))}
              </div>
            </div>
          </div>
          
          <DragOverlay>
            {draggedTaskId ? (
              <div className="bg-[#22252a] p-3 rounded border border-[#579dff] shadow-lg opacity-90 w-72 text-sm text-[#deebff]">
                {tasks.find(t => t.id === draggedTaskId)?.title}
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>
      </div>

      {/* PORTAL RENDER: Conditionally render the modal if a task is selected */}
      {selectedTask && (
        <IssueDetail
          issue={selectedTask}
          onClose={() => setSelectedTask(null)}
        />
      )}
    </div>
  );
};