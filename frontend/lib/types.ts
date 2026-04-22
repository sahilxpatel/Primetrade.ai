export type Role = "USER" | "ADMIN";

export type User = {
  id: string;
  name: string;
  email: string;
  role: Role;
  createdAt: string;
};

export type AuthResponse = {
  user: User;
};

export type Task = {
  id: string;
  title: string;
  description?: string | null;
  userId: string;
  createdAt: string;
  updatedAt: string;
};

export type TaskListResponse = {
  tasks: Task[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type ApiEnvelope<T> = {
  success: boolean;
  message: string;
  data: T;
};
