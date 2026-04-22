import api from "./api";
import { ApiEnvelope, AuthResponse } from "../lib/types";

export const register = async (name: string, email: string, password: string): Promise<AuthResponse> => {
  const { data } = await api.post<ApiEnvelope<AuthResponse>>("/auth/register", { name, email, password });
  return data.data;
};

export const login = async (email: string, password: string): Promise<AuthResponse> => {
  const { data } = await api.post<ApiEnvelope<AuthResponse>>("/auth/login", { email, password });
  return data.data;
};

export const logout = async (): Promise<void> => {
  await api.post("/auth/logout");
};
