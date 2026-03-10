import axios from "axios";
import type { Task, TasksResponse } from "../types/task";

const api = axios.create({ baseURL: "/api/tasks" });

export const fetchTasks = async (
  page = 1,
  limit = 10,
  status?: string,
  search?: string,
): Promise<TasksResponse> => {
  const params: Record<string, string | number> = { page, limit };
  if (status) params.status = status;
  if (search) params.search = search;
  const { data } = await api.get("/", { params });
  return data;
};

export const createTask = async (
  task: Pick<Task, "title" | "description" | "priority">,
): Promise<Task> => {
  const { data } = await api.post("/", task);
  return data;
};

export const updateTaskStatus = async (
  id: string,
  status: Task["status"],
): Promise<Task> => {
  const { data } = await api.patch(`/${id}`, { status });
  return data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/${id}`);
};
