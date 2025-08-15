import { z } from 'zod';

export const registerSchema = z.object({
  body: z.object({
    email: z.string().email(),
    username: z.string().min(3).max(20).regex(/^[a-zA-Z0-9_]+$/),
    password: z.string().min(8),
  }),
});

export const loginSchema = z.object({
  body: z.object({
    emailOrUsername: z.string().min(3),
    password: z.string().min(8),
  }),
});