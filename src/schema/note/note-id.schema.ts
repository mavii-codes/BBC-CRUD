import { z } from "zod";

export const noteIdParamSchema = z.object({
  params: z.object({
    id: z.string().uuid("Invalid note id"),
  }),
});
