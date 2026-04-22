import { Request, Response, NextFunction } from "express";
import { loginUser, registerUser } from "../services/auth.service";
import { clearAuthCookie, setAuthCookie } from "../utils/cookies";

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await registerUser(req.body);
    setAuthCookie(res, result.token);
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      data: {
        user: result.user
      }
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
  try {
    const result = await loginUser(req.body);
    setAuthCookie(res, result.token);
    res.status(200).json({
      success: true,
      message: "Login successful",
      data: {
        user: result.user
      }
    });
  } catch (error) {
    next(error);
  }
};

export const logout = (_req: Request, res: Response): void => {
  clearAuthCookie(res);
  res.status(200).json({
    success: true,
    message: "Logout successful"
  });
};
