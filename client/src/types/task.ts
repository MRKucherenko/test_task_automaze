export interface Task {
  _id: string;
  title: string;
  priority: number;
  done: boolean;
  createdAt: string;
  updatedAt: string;
};

export type TaskStatus = 'all' | 'done' | 'undone';

export interface TaskQueryParams {
  search?: string;
  status?: TaskStatus;
  sortBy?: 'priority';
  order?: 'asc' | 'desc';
};

export interface CreateTaskPayload {
  title: string;
  priority: number;
};