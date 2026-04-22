import { Router } from "express";
import {
  createTaskHandler,
  deleteTaskByIdHandler,
  getTaskByIdHandler,
  listTasksHandler,
  updateTaskByIdHandler
} from "../controllers/task.controller";
import { authenticateJWT } from "../middleware/authenticateJWT";
import { validateRequest } from "../middleware/validateRequest";
import {
  createTaskSchema,
  listTasksQuerySchema,
  taskParamsSchema,
  updateTaskSchema
} from "../validators/task.validator";

const taskRouter = Router();

taskRouter.use(authenticateJWT);

taskRouter.post("/", validateRequest(createTaskSchema), createTaskHandler);
taskRouter.get("/", validateRequest(listTasksQuerySchema), listTasksHandler);
taskRouter.get("/:id", validateRequest(taskParamsSchema), getTaskByIdHandler);
taskRouter.put("/:id", validateRequest(taskParamsSchema), validateRequest(updateTaskSchema), updateTaskByIdHandler);
taskRouter.delete("/:id", validateRequest(taskParamsSchema), deleteTaskByIdHandler);

export default taskRouter;
