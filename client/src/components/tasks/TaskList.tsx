"use client";

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getTasks, deleteTask, updateTask } from "@/lib/api";
import { TaskItem } from "./TaskItem";
import { TaskQueryParams } from "@/types/task";

interface TaskListProps {
  filters: TaskQueryParams;
}

export const TaskList = ({ filters }: TaskListProps) => {
  const queryClient = useQueryClient();

  const { isPending, error, data } = useQuery({
    queryKey: ["toDo", filters],
    queryFn: () => getTasks(filters),
  });

  const toggleMutation = useMutation({
    mutationFn: ({ id, done }: { id: string; done: boolean }) =>
      updateTask(id, { done }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["toDo"],
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: deleteTask,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["toDo"],
      });
    },
  });

  if (isPending === true) {
    return <p className="text-center text-gray-500 py-8">Loading...</p>;
  }

  if (error) {
    return (
      <p className="text-center text-red-500 py-8">Something went wrong</p>
    );
  }

  if (data.length === 0) {
    return <p className="text-center text-gray-500 py-8">No tasks yet</p>;
  }

  return (
    <ul className="bg-white rounded-lg shadow divide-y divide-gray-100">
      {data?.map((task) => (
        <TaskItem
          key={task._id}
          task={task}
          onToggle={() =>
            toggleMutation.mutate({
              id: task._id,
              done: !task.done,
            })
          }
          onDelete={() => deleteMutation.mutate(task._id)}
        />
      ))}
    </ul>
  );
};
