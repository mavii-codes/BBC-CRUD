import { z } from "zod";
import { createNoteSchema } from "./create-note.schema";
import { updateNoteSchema } from "./update-note.schema";
import { noteIdParamSchema } from "./note-id.schema";

export * from "./create-note.schema";
export * from "./update-note.schema";
export * from "./note-id.schema";

export type CreateNoteInput = z.infer<typeof createNoteSchema>["body"];
export type UpdateNoteInput = z.infer<typeof updateNoteSchema>["body"];
export type NoteIdParamInput = z.infer<typeof noteIdParamSchema>["params"];
