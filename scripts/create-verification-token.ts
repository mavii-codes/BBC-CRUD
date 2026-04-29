import "dotenv/config";
import crypto from "node:crypto";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";
import { TokenType } from "../src/generated/prisma/enums";

const email = process.argv[2];

if (!email) {
  console.error("Usage: npx tsx scripts/create-verification-token.ts <email>");
  process.exit(1);
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
});

try {
  const user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    console.error(`User not found for ${email}`);
    process.exit(1);
  }

  await prisma.token.updateMany({
    where: {
      userId: user.id,
      type: TokenType.EMAIL_VERIFY,
      consumedAt: null,
      revokedAt: null,
    },
    data: { revokedAt: new Date() },
  });

  const token = crypto.randomUUID();

  await prisma.token.create({
    data: {
      id: crypto.randomUUID(),
      userId: user.id,
      type: TokenType.EMAIL_VERIFY,
      token,
      expiresAt: new Date(Date.now() + 24 * 60 * 60 * 1000),
    },
  });

  console.log(token);
} finally {
  await prisma.$disconnect();
}
