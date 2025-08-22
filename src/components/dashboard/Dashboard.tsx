"use client";

import { useState } from "react";
import { useAppSelector } from "../../store/hooks";
import Header from "./Header";
import KanbanBoard from "./KanbanBoard";
import TaskFormModal from "./TaskFormModal";
import { Task } from "../../store/slices/taskSlice";

export default function Dashboard() {
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>("");

  const { viewMode } = useAppSelector((state) => state.ui);

  const handleAddTask = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    setEditingTask(null);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setSelectedCategoryId("");
    setIsTaskModalOpen(true);
  };

  const handleCloseTaskModal = () => {
    setIsTaskModalOpen(false);
    setEditingTask(null);
    setSelectedCategoryId("");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto">
        {viewMode === "board" ? (
          <KanbanBoard onAddTask={handleAddTask} onEditTask={handleEditTask} />
        ) : (
          <div className="p-6">
            <div className="text-center py-12">
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                List View
              </h2>
              <p className="text-gray-600">
                List view implementation coming soon...
              </p>
            </div>
          </div>
        )}
      </main>

      <TaskFormModal
        isOpen={isTaskModalOpen}
        onClose={handleCloseTaskModal}
        task={editingTask}
        categoryId={selectedCategoryId}
      />
    </div>
  );
}
