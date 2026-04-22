import { NextFunction, Request, Response } from "express";
import { env } from "../config/env";
import { ApiError } from "../utils/apiError";
import { verifyToken } from "../utils/jwt";

export const authenticateJWT = (req: Request, _res: Response, next: NextFunction): void => {
  try {
    const authHeader = req.headers.authorization;
    const bearerToken = authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : undefined;
    const cookieToken = req.cookies?.[env.COOKIE_NAME];
    const token = cookieToken || bearerToken;

    if (!token) {
      throw new ApiError(401, "Unauthorized: missing or invalid token");
    }
    const decoded = verifyToken(token);

    req.user = {
      id: decoded.id,
      role: decoded.role
    };

    next();
  } catch (_error) {
    next(new ApiError(401, "Unauthorized: invalid or expired token"));
  }
};
