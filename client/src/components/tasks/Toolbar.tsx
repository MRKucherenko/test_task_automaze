"use client";

import { TaskQueryParams, TaskStatus } from "@/types/task";

interface ToolbarProps {
  filters: TaskQueryParams;
  onFiltersChange: (filters: TaskQueryParams) => void;
}

export const ToolBar = ({ filters, onFiltersChange }: ToolbarProps) => {
  const handleSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    onFiltersChange({ ...filters, search: event.target.value });
  };

  const handleStatus = (event: React.ChangeEvent<HTMLSelectElement>) => {
    onFiltersChange({ ...filters, status: event.target.value as TaskStatus });
  };

  const handleSort = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const [sortBy, order] = event.target.value.split("-");

    onFiltersChange({
      ...filters,
      sortBy: sortBy as "priority",
      order: order as "asc" | "desc",
    });
  };

  return (
    <div className="flex flex-col gap-2 sm:flex-row sm:flex-1 sm:gap-3">
      <input
        type="text"
        placeholder="Search Tasks"
        value={filters.search ?? ""}
        onChange={handleSearch}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:flex-1"
      />
      <div className="flex gap-2">
        <select
          value={filters.status ?? "all"}
          onChange={handleStatus}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:flex-none"
        >
          <option value="all">All</option>
          <option value="done">Done</option>
          <option value="undone">Undone</option>
        </select>
        <select
          value={`${filters.sortBy}-${filters.order}`}
          onChange={handleSort}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 sm:flex-none"
        >
          <option value="priority-asc">Priority: Low to High</option>
          <option value="priority-desc">Priority: High to Low</option>
        </select>
      </div>
    </div>
  );
};
