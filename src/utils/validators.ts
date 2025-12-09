// src/utils/validators.ts
import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export const registerSchema = z.object({
  name: z.string().min(3),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["client", "agent"]).optional(),
});

export const createTicketSchema = z.object({
  title: z.string().min(5),
  description: z.string().min(10),
  priority: z.enum(["low", "medium", "high"]).optional(),
});

export const commentSchema = z.object({
  ticketId: z.number(),
  authorId: z.number(),
  message: z.string().min(1),
});
