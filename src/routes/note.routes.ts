import { Router } from "express";
import { NoteController } from "@/controllers/note.controller";
import { AuthMiddleware } from "@/middlewares/auth-middleware";
import { validateSchema } from "@/middlewares/validate-schema";
import { createNoteSchema, updateNoteSchema, noteIdParamSchema } from "@/schema/note";

const router = Router();
const noteController = new NoteController();
const auth = new AuthMiddleware();

router.use("/v1", auth.execute);

router.post("/v1", validateSchema(createNoteSchema), noteController.createNote);
router.get("/v1", noteController.getAllNotes);
router.get("/v1/:id", validateSchema(noteIdParamSchema), noteController.getNote);
router.patch("/v1/:id", validateSchema(noteIdParamSchema), validateSchema(updateNoteSchema), noteController.updateNote);
router.delete("/v1/:id", validateSchema(noteIdParamSchema), noteController.deleteNote);

export default router;
