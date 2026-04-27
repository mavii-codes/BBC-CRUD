import { z } from "zod";

export const updateNoteSchema = z.object({
  body: z
    .object({
      title: z.string().min(1, "Title must not be empty").max(120, "Title must not exceed 120 characters").optional(),
      content: z.string().min(1, "Content must not be empty").max(5000, "Content must not exceed 5000 characters").optional(),
    })
    .refine((value) => value.title !== undefined || value.content !== undefined, {
      message: "At least one field (title or content) is required",
      path: ["title"],
    }),
});
