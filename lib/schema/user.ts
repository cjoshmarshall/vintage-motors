import { z } from "zod";

export const createUserSchema = z.object({
  id: z.uuid(),
  name: z.string(),
  email: z.string(),
  phone: z.string(),
});

export type CreateUserSchema = z.infer<typeof createUserSchema>;
