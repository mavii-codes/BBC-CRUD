import { z } from "zod";

export const createNoteSchema = z.object({
  body: z.object({
    title: z
      .string({ message: "Title is required" })
      .min(1, "Title is required")
      .max(120, "Title must not exceed 120 characters"),
    content: z
      .string({ message: "Content is required" })
      .min(1, "Content is required")
      .max(5000, "Content must not exceed 5000 characters"),
  }),
});
