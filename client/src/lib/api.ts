import { Task, TaskQueryParams, CreateTaskPayload } from "@/types/task";

export const getTasks = async (params: TaskQueryParams): Promise<Task[]> => {
  const searchParams = new URLSearchParams();
  if (params.search) {
    searchParams.set('search', params.search);
  }
  if (params.status) {
    searchParams.set('status', params.status);
  }
  if (params.sortBy) {
    searchParams.set('sortBy', params.sortBy);
  }
  if (params.order) {
    searchParams.set('order', params.order);
  }

  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/task?${searchParams}`);

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message);
  }

  const json = await response.json();

  return json.data;
}

export const createTask = async (payload: CreateTaskPayload): Promise<Task> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/task`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message);
  }

  const json = await response.json();

  return json.data.result;
}

export const updateTask = async (id: string, payload: Partial<CreateTaskPayload & {done: boolean}>): Promise<Task> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/task/${id}`,{
    method: 'PATCH',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message);
  }

  const json = await response.json();

  return json.data;
}

export const deleteTask = async (id: string): Promise<void> => {
  const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/task/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message);
  }
}