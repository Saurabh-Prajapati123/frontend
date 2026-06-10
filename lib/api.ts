import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api",
  withCredentials: false,
});

export const googleCallback = async (code: string, redirectUri: string) => {
  const res = await api.post("/auth/google/callback", {
    code,
    redirect_uri: redirectUri,
  });
  return res.data;
};

export const fetchTasks = async () => {
  const res = await api.get("/tasks");
  return res.data.tasks;
};

export const createTask = async (data: {
  title: string;
  description: string;
  assigned_to: string | null;
  created_by: string;
}) => {
  const res = await api.post("/tasks", data);
  return res.data.task;
};

export const updateTask = async (
  taskId: string,
  data: Partial<{
    title: string;
    description: string;
    status: string;
    assigned_to: string;
  }>
) => {
  const res = await api.put(`/tasks/${taskId}`, data);
  return res.data.task;
};

export const deleteTask = async (taskId: string) => {
  await api.delete(`/tasks/${taskId}`);
};

export const fetchUsers = async () => {
  const res = await api.get("/users");
  return res.data.users;
};