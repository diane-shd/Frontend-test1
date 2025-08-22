"use client";

import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { moveTask } from "../../store/slices/taskSlice";
import { Category } from "../../store/slices/categorySlice";
import { Task } from "../../store/slices/taskSlice";
import TaskCard from "./TaskCard";
import { FiPlus, FiMoreHorizontal } from "react-icons/fi";
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  DragOverEvent,
  closestCorners,
} from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable";
import { createPortal } from "react-dom";

interface KanbanBoardProps {
  onAddTask: (categoryId: string) => void;
  onEditTask: (task: Task) => void;
}

export default function KanbanBoard({
  onAddTask,
  onEditTask,
}: KanbanBoardProps) {
  const dispatch = useAppDispatch();
  const { categories } = useAppSelector((state) => state.categories);
  const { tasks } = useAppSelector((state) => state.tasks);
  const {
    searchQuery,
    selectedSeverity,
    selectedStatus,
    selectedAssignedTo,
    selectedPentest,
    selectedTarget,
    sortBy,
  } = useAppSelector((state) => state.ui);
  const [activeTask, setActiveTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event: DragStartEvent) => {
    const task = tasks.find((t) => t.id === event.active.id);
    if (task) {
      setActiveTask(task);
    }
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const taskId = active.id as string;
      const task = tasks.find((t) => t.id === taskId);

      if (task) {
        // Check if dropping on a category (column)
        const category = categories.find((cat) => cat.id === over.id);
        if (category) {
          // Moving task to a different category
          dispatch(moveTask({ taskId, newCategoryId: category.id }));
        }
      }
    }

    setActiveTask(null);
  };

  // Filter and search tasks
  const getFilteredTasks = () => {
    let filteredTasks = [...tasks];

    // Search filter
    if (searchQuery) {
      filteredTasks = filteredTasks.filter(
        (task) =>
          task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          task.description?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Severity filter
    if (selectedSeverity.length > 0) {
      filteredTasks = filteredTasks.filter((task) =>
        selectedSeverity.includes(task.severity)
      );
    }

    // Status filter (category name) - only apply if explicitly selected
    if (selectedStatus.length > 0) {
      filteredTasks = filteredTasks.filter((task) => {
        const category = categories.find((cat) => cat.id === task.categoryId);
        return category && selectedStatus.includes(category.name);
      });
    }

    // Assigned To filter
    if (selectedAssignedTo.length > 0) {
      filteredTasks = filteredTasks.filter((task) =>
        selectedAssignedTo.includes(task.assignedTo)
      );
    }

    // Sort tasks
    if (sortBy) {
      filteredTasks.sort((a, b) => {
        switch (sortBy) {
          case "Date Created":
            return (
              new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
            );
          case "Severity":
            const severityOrder = { Critical: 4, High: 3, Medium: 2, Low: 1 };
            return (
              (severityOrder[b.severity as keyof typeof severityOrder] || 0) -
              (severityOrder[a.severity as keyof typeof severityOrder] || 0)
            );
          case "Status":
            const categoryA = categories.find((cat) => cat.id === a.categoryId);
            const categoryB = categories.find((cat) => cat.id === b.categoryId);
            return (categoryA?.name || "").localeCompare(categoryB?.name || "");
          case "Assigned To":
            return a.assignedTo.localeCompare(b.assignedTo);
          case "Score":
            return 0;
          default:
            return 0;
        }
      });
    }

    return filteredTasks;
  };

  const getTasksForCategory = (categoryId: string) => {
    const filteredTasks = getFilteredTasks();
    return filteredTasks.filter((task) => task.categoryId === categoryId);
  };

  // Define status colors for the dots
  const getStatusColor = (categoryName: string) => {
    switch (categoryName.toLowerCase()) {
      case "draft":
        return "bg-gray-400";
      case "unsolved":
        return "bg-blue-500";
      case "under review":
        return "bg-orange-500";
      case "solved":
        return "bg-green-500";
      case "need":
        return "bg-red-500";
      default:
        return "bg-gray-400";
    }
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      collisionDetection={closestCorners}
    >
      <div className="flex gap-6 p-6 overflow-x-auto min-h-screen">
        {categories.map((category) => {
          const categoryTasks = getTasksForCategory(category.id);
          return (
            <div
              key={category.id}
              className="flex-shrink-0 w-80 bg-white rounded-lg border border-gray-200 shadow-sm"
              data-category-id={category.id}
            >
              {/* Category Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-3 h-3 rounded-full ${getStatusColor(
                      category.name
                    )}`}
                  />
                  <h3 className="font-semibold text-gray-900 text-sm">
                    {category.name}
                  </h3>
                  <span className="bg-gray-100 text-gray-600 text-xs font-medium px-2 py-1 rounded-full">
                    {categoryTasks.length}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <button
                    className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100 transition-colors"
                    title="More options"
                  >
                    <FiMoreHorizontal className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => onAddTask(category.id)}
                    className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100 transition-colors"
                    title={`Add task to ${category.name}`}
                  >
                    <FiPlus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Tasks */}
              <SortableContext
                items={categoryTasks.map((task) => task.id)}
                strategy={verticalListSortingStrategy}
              >
                <div
                  className="p-3 space-y-3 min-h-[400px]"
                  data-category-id={category.id}
                >
                  {categoryTasks.map((task) => (
                    <div key={task.id} className="cursor-move">
                      <TaskCard task={task} onEdit={onEditTask} />
                    </div>
                  ))}

                  {categoryTasks.length === 0 && (
                    <div className="text-center py-12 text-gray-400 text-sm">
                      <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 rounded-full flex items-center justify-center">
                        <FiPlus className="h-6 w-6 text-gray-300" />
                      </div>
                      <p>No tasks yet</p>
                      <p className="text-xs">Add a new task to get started</p>
                    </div>
                  )}
                </div>
              </SortableContext>
            </div>
          );
        })}
      </div>

      {/* Drag Overlay */}
      {activeTask &&
        createPortal(
          <DragOverlay>
            <div className="w-80">
              <TaskCard task={activeTask} onEdit={onEditTask} />
            </div>
          </DragOverlay>,
          document.body
        )}
    </DndContext>
  );
}
