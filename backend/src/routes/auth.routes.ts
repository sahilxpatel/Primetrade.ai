import { Router } from "express";
import { login, logout, register } from "../controllers/auth.controller";
import { validateRequest } from "../middleware/validateRequest";
import { loginSchema, registerSchema } from "../validators/auth.validator";

const authRouter = Router();

authRouter.post("/register", validateRequest(registerSchema), register);
authRouter.post("/login", validateRequest(loginSchema), login);
authRouter.post("/logout", logout);

export default authRouter;
