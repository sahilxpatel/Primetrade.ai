import api from "./api";
import { ApiEnvelope, User } from "../lib/types";

export const getMe = async (): Promise<User> => {
  const { data } = await api.get<ApiEnvelope<User>>("/users/me");
  return data.data;
};
