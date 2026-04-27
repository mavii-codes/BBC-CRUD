import { prisma } from "@/lib/prisma";

export class NoteRepository {
  async create(data: { title: string; content: string; userId: string }) {
    return prisma.note.create({ data });
  }

  async findAllByUserId(userId: string) {
    return prisma.note.findMany({
      where: { userId },
      orderBy: { createdAt: "desc" },
    });
  }

  async findByIdForUser(id: string, userId: string) {
    return prisma.note.findFirst({
      where: { id, userId },
    });
  }

  async updateByIdForUser(id: string, userId: string, data: { title?: string; content?: string }) {
    return prisma.note.updateMany({
      where: { id, userId },
      data,
    });
  }

  async deleteByIdForUser(id: string, userId: string) {
    return prisma.note.deleteMany({
      where: { id, userId },
    });
  }
}
