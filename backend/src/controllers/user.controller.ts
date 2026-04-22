import { NextFunction, Request, Response } from "express";
import { getOwnProfile, listUsers } from "../services/user.service";

export const getMe = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const user = req.user ? await getOwnProfile(req.user.id) : null;

    res.status(200).json({
      success: true,
      message: "Profile fetched successfully",
      data: user
    });
  } catch (error) {
    next(error);
  }
};

export const listUsersHandler = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const users = await listUsers();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: users
    });
  } catch (error) {
    next(error);
  }
};
