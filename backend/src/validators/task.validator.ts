import { z } from "zod";

export const taskParamsSchema = z.object({
  params: z.object({
    id: z.string().uuid("Task ID must be a valid UUID")
  })
});

export const createTaskSchema = z.object({
  body: z.object({
    title: z.string().trim().min(1, "Title is required").max(120, "Title must be less than 120 characters"),
    description: z
      .string()
      .trim()
      .max(1000, "Description must be less than 1000 characters")
      .optional()
  })
});

export const updateTaskSchema = z.object({
  body: z
    .object({
      title: z
        .string()
        .trim()
        .min(1, "Title cannot be empty")
        .max(120, "Title must be less than 120 characters")
        .optional(),
      description: z
        .string()
        .trim()
        .max(1000, "Description must be less than 1000 characters")
        .optional()
    })
    .refine((data) => Object.keys(data).length > 0, {
      message: "At least one field is required",
      path: ["body"]
    })
});

export const listTasksQuerySchema = z.object({
  query: z.object({
    page: z.coerce.number().int().positive().default(1),
    limit: z.coerce.number().int().positive().max(100).default(10),
    search: z.string().max(120).optional()
  })
});
