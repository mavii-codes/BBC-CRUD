import { NoteRepository } from "@/repositories/note.repository";

export async function DeleteNoteService(id: string, userId: string) {
  const noteRepository = new NoteRepository();

  try {
    const deleteResult = await noteRepository.deleteByIdForUser(id, userId);
    if (deleteResult.count === 0) {
      return { code: 404, status: "error", message: "Note not found" };
    }

    return {
      code: 200,
      status: "success",
      message: "Note deleted successfully",
    };
  } catch (error) {
    console.error("DeleteNoteService Error", error);
    return { code: 500, status: "error", message: "Unable to delete note" };
  }
}
