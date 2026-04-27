import { NoteRepository } from "@/repositories/note.repository";

export async function CreateNoteService(data: { title: string; content: string; userId: string }) {
  const noteRepository = new NoteRepository();

  try {
    const note = await noteRepository.create({
      title: data.title,
      content: data.content,
      userId: data.userId,
    });

    return {
      code: 201,
      status: "success",
      message: "Note created successfully",
      data: note,
    };
  } catch (error) {
    console.error("CreateNoteService Error", error);
    return { code: 500, status: "error", message: "Unable to create note" };
  }
}
