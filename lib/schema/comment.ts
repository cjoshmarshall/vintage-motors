import { z } from "zod";

export const contactFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().min(1, "Email is required").email("Invalid email"),
  phone: z.string().min(1, "Phone is required"),
  comment: z.string().min(1, "Comment is required"),
});

export const commentCreateInput = contactFormSchema;

export type ContactFormValues = z.infer<typeof contactFormSchema>;
export type CommentCreateInput = z.infer<typeof commentCreateInput>;
