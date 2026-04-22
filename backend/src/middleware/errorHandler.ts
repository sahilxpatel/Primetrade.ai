import { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";
import { env } from "../config/env";
import { ApiError } from "../utils/apiError";

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction): void => {
  if (error instanceof ZodError) {
    res.status(400).json({
      success: false,
      message: "Validation error",
      errors: error.errors.map((issue) => ({
        path: issue.path.join("."),
        message: issue.message
      }))
    });
    return;
  }

  if (error instanceof ApiError) {
    res.status(error.statusCode).json({
      success: false,
      message: error.message,
      errors: error.errors,
      ...(env.NODE_ENV === "development" && { stack: error.stack })
    });
    return;
  }

  const fallbackError = error as Error;
  res.status(500).json({
    success: false,
    message: fallbackError?.message || "Internal server error",
    ...(env.NODE_ENV === "development" && { stack: fallbackError?.stack })
  });
};
