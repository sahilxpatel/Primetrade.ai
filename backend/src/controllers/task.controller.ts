import { Request, Response, NextFunction } from "express";
import {
  createTask,
  deleteTaskById,
  getTaskById,
  listTasks,
  updateTaskById
} from "../services/task.service";
import { ApiError } from "../utils/apiError";

const requireUser = (req: Request) => {
  if (!req.user) {
    throw new ApiError(401, "Unauthorized");
  }

  return req.user;
};

export const createTaskHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = requireUser(req);
    const task = await createTask(req.body, user);

    res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

export const listTasksHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = requireUser(req);
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    const search = req.query.search ? String(req.query.search) : undefined;

    const result = await listTasks({ page, limit, search }, user);

    res.status(200).json({
      success: true,
      message: "Tasks fetched successfully",
      data: result
    });
  } catch (error) {
    next(error);
  }
};

export const getTaskByIdHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = requireUser(req);
    const task = await getTaskById(req.params.id, user);

    res.status(200).json({
      success: true,
      message: "Task fetched successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

export const updateTaskByIdHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = requireUser(req);
    const task = await updateTaskById(req.params.id, req.body, user);

    res.status(200).json({
      success: true,
      message: "Task updated successfully",
      data: task
    });
  } catch (error) {
    next(error);
  }
};

export const deleteTaskByIdHandler = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = requireUser(req);
    await deleteTaskById(req.params.id, user);

    res.status(200).json({
      success: true,
      message: "Task deleted successfully"
    });
  } catch (error) {
    next(error);
  }
};
