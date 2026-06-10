export interface User {
  id: string;
  email: string;
  name: string;
  avatar_url: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: "pending" | "in_progress" | "completed";
  created_by: string;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
  creator?: User;
  assignee?: User;
}