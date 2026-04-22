"use client";

import { User } from "./types";

const USER_KEY = "user";

export const persistSession = (user: User) => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearSession = () => {
  localStorage.removeItem(USER_KEY);
};

export const getStoredUser = <T>() => {
  const rawUser = localStorage.getItem(USER_KEY);
  if (!rawUser) {
    return null;
  }

  try {
    return JSON.parse(rawUser) as T;
  } catch (_error) {
    clearSession();
    return null;
  }
};
