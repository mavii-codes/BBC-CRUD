import { NoteRepository } from "@/repositories/note.repository";

export async function GetNoteService(id: string, userId: string) {
  const noteRepository = new NoteRepository();

  try {
    const note = await noteRepository.findByIdForUser(id, userId);
    if (!note) {
      return { code: 404, status: "error", message: "Note not found" };
    }

    return {
      code: 200,
      status: "success",
      message: "Note fetched successfully",
      data: note,
    };
  } catch (error) {
    console.error("GetNoteService Error", error);
    return { code: 500, status: "error", message: "Unable to fetch note" };
  }
}
