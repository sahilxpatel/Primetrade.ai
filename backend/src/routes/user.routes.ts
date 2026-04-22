import { Role } from "@prisma/client";
import { Router } from "express";
import { getMe, listUsersHandler } from "../controllers/user.controller";
import { authenticateJWT } from "../middleware/authenticateJWT";
import { authorizeRoles } from "../middleware/authorizeRoles";

const userRouter = Router();

userRouter.use(authenticateJWT);

userRouter.get("/me", getMe);
userRouter.get("/", authorizeRoles(Role.ADMIN), listUsersHandler);

export default userRouter;
