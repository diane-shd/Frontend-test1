"use client";

import { FiCheckCircle, FiStar, FiSettings, FiTrash2 } from "react-icons/fi";
import { useState } from "react";
import { useAppDispatch } from "../../store/hooks";
import { deleteTask, Task } from "../../store/slices/taskSlice";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
}

export default function TaskCard({ task, onEdit }: TaskCardProps) {
  const dispatch = useAppDispatch();
  const [isHovered, setIsHovered] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  // Make the card draggable
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case "low":
        return "bg-yellow-100 text-yellow-800 border-yellow-200";
      case "medium":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200";
      case "critical":
        return "bg-red-100 text-red-800 border-red-200";
      default:
        return "bg-gray-100 text-gray-800 border-gray-200";
    }
  };

  const handleDelete = () => {
    dispatch(deleteTask(task.id));
    setShowDeleteModal(false);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const day = date.getDate();
    const month = date.toLocaleDateString("en-US", { month: "short" });
    const time = date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
    });
    return `${day} ${month}, ${time}`;
  };

  // Generate a random score for demo purposes (you can add this field to tasks if needed)
  const taskScore = (Math.random() * 8 + 2).toFixed(1);

  // Generate a random source for demo purposes (you can add this field to tasks if needed)
  const sources = ["Hypejab", "Getastra", "Source C...", "Nuclei", "Zap"];
  const taskSource = sources[Math.floor(Math.random() * sources.length)];

  return (
    <>
      <div
        ref={setNodeRef}
        style={style}
        {...attributes}
        {...listeners}
        className={`bg-white rounded-lg border border-gray-200 p-4 shadow-sm hover:shadow-md transition-all duration-200 cursor-move ${
          isHovered ? "ring-2 ring-blue-500" : ""
        } ${isDragging ? "rotate-3 scale-105" : ""}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Header with ID, Timestamp, and Close Button */}
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs font-mono text-gray-500">
                #{task.id}
              </span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-500">
                {formatDate(task.createdAt)}
              </span>
            </div>
          </div>

          {/* Close Button */}
          <button
            onClick={() => setShowDeleteModal(true)}
            className="p-1 text-gray-400 hover:text-red-600 rounded-full hover:bg-red-50 transition-colors"
            title="Delete task"
          >
            <FiTrash2 className="h-3 w-3" />
          </button>
        </div>

        {/* Task Title */}
        <h3 className="text-sm font-medium text-gray-900 mb-3 line-clamp-2">
          {task.title}
        </h3>

        {/* Severity Tag */}
        <div className="flex items-center justify-between mb-3">
          <span
            className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getSeverityColor(
              task.severity
            )}`}
          >
            {task.severity.charAt(0).toUpperCase() + task.severity.slice(1)}
          </span>

          {/* Source Tag */}
          <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
            {taskSource}
          </span>
        </div>

        {/* Score and Actions Row */}
        <div className="flex items-center justify-between">
          {/* Score */}
          <div className="flex items-center space-x-1">
            <span className="text-sm font-medium text-gray-900">
              {taskScore}
            </span>
            <FiStar className="h-3 w-3 text-yellow-400 fill-current" />
          </div>

          {/* Action Icons */}
          <div className="flex items-center space-x-2">
            {/* Verification Icon (randomly show for some cards) */}
            {Math.random() > 0.5 && (
              <div className="relative group">
                <FiCheckCircle className="h-4 w-4 text-blue-500" />
                <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap">
                  Verified by {task.assignedTo}
                </div>
              </div>
            )}

            {/* Settings Icon */}
            <button
              onClick={() => onEdit(task)}
              className="p-1 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100 transition-colors"
              title="Settings"
            >
              <FiSettings className="h-3 w-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-sm w-full mx-4 shadow-xl">
            {/* Modal Header */}
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <FiTrash2 className="h-5 w-5 text-red-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  Delete Task
                </h3>
                <p className="text-sm text-gray-500">
                  This action cannot be undone
                </p>
              </div>
            </div>

            {/* Modal Content */}
            <div className="mb-6">
              <p className="text-gray-700">
                Are you sure you want to delete{" "}
                <span className="font-semibold">
                  &ldquo;{task.title}&rdquo;
                </span>
                ?
              </p>
              <p className="text-sm text-gray-500 mt-2">
                This will permanently remove the task from the system.
              </p>
            </div>

            {/* Modal Actions */}
            <div className="flex space-x-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-md text-sm font-medium hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 transition-colors"
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
