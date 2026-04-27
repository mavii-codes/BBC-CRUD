import { Request, Response } from "express";
import { CreateNoteService, GetAllNotesService, GetNoteService, UpdateNoteService, DeleteNoteService } from "@/services/note";

export class NoteController {
  public createNote = async (req: Request, res: Response) => {
    const { title, content } = req.body ?? {};
    const userId = (req as any).user?.sub as string;

    const result = await CreateNoteService({ title, content, userId });
    return res.status(result.code).json(result);
  };

  public getAllNotes = async (req: Request, res: Response) => {
    const userId = (req as any).user?.sub as string;

    const result = await GetAllNotesService(userId);
    return res.status(result.code).json(result);
  };

  public getNote = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const userId = (req as any).user?.sub as string;

    const result = await GetNoteService(id, userId);
    return res.status(result.code).json(result);
  };

  public updateNote = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const { title, content } = req.body ?? {};
    const userId = (req as any).user?.sub as string;

    const result = await UpdateNoteService({ id, title, content, userId });
    return res.status(result.code).json(result);
  };

  public deleteNote = async (req: Request, res: Response) => {
    const id = req.params.id as string;
    const userId = (req as any).user?.sub as string;

    const result = await DeleteNoteService(id, userId);
    return res.status(result.code).json(result);
  };
}
