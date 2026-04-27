import { NoteRepository } from "@/repositories/note.repository";

interface UpdateNoteData {
  id: string;
  userId: string;
  title?: string;
  content?: string;
}

export async function UpdateNoteService(data: UpdateNoteData) {
  const noteRepository = new NoteRepository();

  try {
    const updateResult = await noteRepository.updateByIdForUser(data.id, data.userId, {
      title: data.title,
      content: data.content,
    });

    if (updateResult.count === 0) {
      return { code: 404, status: "error", message: "Note not found" };
    }

    const note = await noteRepository.findByIdForUser(data.id, data.userId);

    return {
      code: 200,
      status: "success",
      message: "Note updated successfully",
      data: note,
    };
  } catch (error) {
    console.error("UpdateNoteService Error", error);
    return { code: 500, status: "error", message: "Unable to update note" };
  }
}
