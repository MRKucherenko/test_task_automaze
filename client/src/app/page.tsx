"use client";

import { AddTaskModal } from "@/components/tasks/AddTaskModal";
import { TaskList } from "@/components/tasks/TaskList";
import { useState } from "react";
import { TaskQueryParams } from "@/types/task";
import { ToolBar } from "@/components/tasks/Toolbar";

export default function Home() {
  const [filters, setFilters] = useState<TaskQueryParams>({});

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-2xl mx-auto px-4 py-6 sm:py-8">
        <h1 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4 sm:mb-6">
          Tasks
        </h1>
        <div className="flex flex-col gap-3 mb-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <ToolBar filters={filters} onFiltersChange={setFilters} />
          <AddTaskModal />
        </div>
        <TaskList filters={filters} />
      </div>
    </main>
  );
}
