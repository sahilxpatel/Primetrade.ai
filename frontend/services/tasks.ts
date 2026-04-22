import { ApiEnvelope, Task, TaskListResponse } from "../lib/types";
import api from "./api";

export const fetchTasks = async (page = 1, limit = 10, search = ""): Promise<TaskListResponse> => {
  const { data } = await api.get<ApiEnvelope<TaskListResponse>>("/tasks", {
    params: { page, limit, search: search || undefined }
  });
  return data.data;
};

export const createTask = async (payload: { title: string; description?: string }): Promise<Task> => {
  const { data } = await api.post<ApiEnvelope<Task>>("/tasks", payload);
  return data.data;
};

export const updateTask = async (
  id: string,
  payload: { title?: string; description?: string }
): Promise<Task> => {
  const { data } = await api.put<ApiEnvelope<Task>>(`/tasks/${id}`, payload);
  return data.data;
};

export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};
