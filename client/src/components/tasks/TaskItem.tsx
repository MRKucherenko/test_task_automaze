"use client";

import { Task } from "@/types/task";

interface TaskItemProps {
  task: Task;
  onToggle: (id: string, done: boolean) => void;
  onDelete: (id: string) => void;
}

export const TaskItem = ({ task, onToggle, onDelete }: TaskItemProps) => {
  const handleToggle = () => {
    onToggle(task._id, !task.done);
  };

  const handleDelete = () => {
    onDelete(task._id);
  };

  return (
    <li className="flex items-center gap-3 px-3 py-3 sm:px-4 hover:bg-gray-50">
      <label className="flex items-center gap-3 flex-1 min-w-0">
        <input
          type="checkbox"
          checked={task.done}
          onChange={handleToggle}
          className="w-4 h-4 accent-indigo-600 cursor-pointer"
        />
        <span
          className={`truncate ${task.done ? "line-through text-gray-400" : ""}`}
        >
          {task.title}
        </span>
      </label>
      <span className="text-xs font-medium px-2 py-1 rounded-full bg-indigo-50 text-indigo-700">{`Priority: ${task.priority}`}</span>
      <button
        onClick={handleDelete}
        className="text-gray-400 hover:text-red-500 text-sm px-2 py-1"
      >
        Delete
      </button>
    </li>
  );
};
