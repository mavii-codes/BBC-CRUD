import { NoteRepository } from "@/repositories/note.repository";

export async function GetAllNotesService(userId: string) {
  const noteRepository = new NoteRepository();

  try {
    const notes = await noteRepository.findAllByUserId(userId);

    return {
      code: 200,
      status: "success",
      message: "Notes fetched successfully",
      data: notes,
    };
  } catch (error) {
    console.error("GetAllNotesService Error", error);
    return { code: 500, status: "error", message: "Unable to fetch notes" };
  }
}
