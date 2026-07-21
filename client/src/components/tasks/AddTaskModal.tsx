"use client";

import { useState } from "react";
import { Modal } from "../ui/Modal";
import { createTask } from "@/lib/api";
import { useMutation, useQueryClient } from "@tanstack/react-query";

export const AddTaskModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState<number | "">(1);
  const queryClient = useQueryClient();

  const mutation = useMutation({
    mutationFn: createTask,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["toDo"] });
      setTitle("");
      setPriority(1);
      setIsOpen(false);
    },
  });

  const toggleButton = () => {
    setIsOpen(!isOpen);
  };

  const onClose = () => {
    setIsOpen(false);
  };

  const toggleForm = (event: React.ChangeEvent<HTMLInputElement>) => {
    const { value, name } = event.target;

    switch (name) {
      case "title":
        setTitle(value);
        return;

      case "priority":
        setPriority(value === "" ? "" : Number(value));
        return;

      default:
        return;
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (title.trim() === "" || priority === "") {
      return;
    }

    mutation.mutate({ title, priority });
  };

  return (
    <>
      <button
        onClick={toggleButton}
        className="w-full sm:w-auto bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 whitespace-nowrap"
      >
        Add Task
      </button>
      {isOpen && (
        <Modal onClose={onClose}>
          <form onSubmit={handleSubmit}>
            <label className="block mb-3">
              Title
              <input
                type="text"
                value={title}
                name="title"
                onChange={toggleForm}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>
            <label className="block mb-3">
              Priority
              <input
                type="number"
                value={priority}
                name="priority"
                min={1}
                max={10}
                onChange={toggleForm}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>
            <button
              type="submit"
              className="w-full sm:w-auto bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 whitespace-nowrap"
            >
              Add Task
            </button>
          </form>
        </Modal>
      )}
    </>
  );
};
