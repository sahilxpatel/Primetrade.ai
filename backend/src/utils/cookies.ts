import { Response } from "express";
import { env } from "../config/env";

const ONE_DAY_MS = 24 * 60 * 60 * 1000;

const baseCookieOptions = {
  httpOnly: true,
  sameSite: "lax" as const,
  secure: env.COOKIE_SECURE,
  maxAge: ONE_DAY_MS
};

export const setAuthCookie = (res: Response, token: string) => {
  res.cookie(env.COOKIE_NAME, token, baseCookieOptions);
};

export const clearAuthCookie = (res: Response) => {
  res.clearCookie(env.COOKIE_NAME, baseCookieOptions);
};
