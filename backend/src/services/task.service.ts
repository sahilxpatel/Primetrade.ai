import { Role } from "@prisma/client";
import { deleteCacheByPattern, getCache, setCache } from "../config/redis";
import { prisma } from "../config/prisma";
import { ApiError } from "../utils/apiError";

type CreateTaskInput = {
  title: string;
  description?: string;
};

type UpdateTaskInput = {
  title?: string;
  description?: string;
};

type ListTasksQuery = {
  page: number;
  limit: number;
  search?: string;
};

type UserContext = {
  id: string;
  role: Role;
};

type TaskListResult = {
  tasks: Awaited<ReturnType<typeof prisma.task.findMany>>;
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

const TASK_LIST_TTL_SECONDS = 60;
const TASK_ITEM_TTL_SECONDS = 60;

const assertOwnershipOrAdmin = (taskUserId: string, user: UserContext) => {
  if (user.role === Role.ADMIN) {
    return;
  }

  if (taskUserId !== user.id) {
    throw new ApiError(403, "Forbidden: you can only access your own tasks");
  }
};

const getTaskListCacheKey = (query: ListTasksQuery, user: UserContext) => {
  return `tasks:list:${user.role}:${user.id}:${query.page}:${query.limit}:${query.search ?? ""}`;
};

const getTaskItemCacheKey = (taskId: string, user: UserContext) => {
  return `tasks:item:${taskId}:${user.role}:${user.id}`;
};

const invalidateTaskCache = async (taskId?: string) => {
  await deleteCacheByPattern("tasks:list:*");
  if (taskId) {
    await deleteCacheByPattern(`tasks:item:${taskId}:*`);
  }
};

export const createTask = async (payload: CreateTaskInput, user: UserContext) => {
  const task = await prisma.task.create({
    data: {
      title: payload.title,
      description: payload.description,
      userId: user.id
    }
  });

  await invalidateTaskCache();
  return task;
};

export const listTasks = async (query: ListTasksQuery, user: UserContext) => {
  const cacheKey = getTaskListCacheKey(query, user);
  const cachedResult = await getCache<TaskListResult>(cacheKey);

  if (cachedResult) {
    return cachedResult;
  }

  const { page, limit, search } = query;
  const skip = (page - 1) * limit;

  const where = {
    ...(user.role === Role.USER ? { userId: user.id } : {}),
    ...(search
      ? {
          OR: [
            { title: { contains: search, mode: "insensitive" as const } },
            { description: { contains: search, mode: "insensitive" as const } }
          ]
        }
      : {})
  };

  const [tasks, total] = await Promise.all([
    prisma.task.findMany({
      where,
      skip,
      take: limit,
      orderBy: { createdAt: "desc" }
    }),
    prisma.task.count({ where })
  ]);

  const result = {
    tasks,
    meta: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit)
    }
  };

  await setCache(cacheKey, result, TASK_LIST_TTL_SECONDS);
  return result;
};

export const getTaskById = async (taskId: string, user: UserContext) => {
  const cacheKey = getTaskItemCacheKey(taskId, user);
  const cachedTask = await getCache<Awaited<ReturnType<typeof prisma.task.findUnique>>>(cacheKey);

  if (cachedTask) {
    return cachedTask;
  }

  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  assertOwnershipOrAdmin(task.userId, user);
  await setCache(cacheKey, task, TASK_ITEM_TTL_SECONDS);
  return task;
};

export const updateTaskById = async (taskId: string, payload: UpdateTaskInput, user: UserContext) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  assertOwnershipOrAdmin(task.userId, user);

  const updatedTask = await prisma.task.update({
    where: { id: taskId },
    data: payload
  });

  await invalidateTaskCache(taskId);
  return updatedTask;
};

export const deleteTaskById = async (taskId: string, user: UserContext) => {
  const task = await prisma.task.findUnique({ where: { id: taskId } });
  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  assertOwnershipOrAdmin(task.userId, user);

  await prisma.task.delete({ where: { id: taskId } });
  await invalidateTaskCache(taskId);
};
