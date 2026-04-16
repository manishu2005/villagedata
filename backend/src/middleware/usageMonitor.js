import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const autoSuspend = async (apiKey, count, limit) => {

  if (count > limit) {
    const key = await prisma.apiKey.findUnique({
      where: { apiKey },
    });

    await prisma.user.update({
      where: { id: key.userId },
      data: { status: "SUSPENDED" },
    });
  }
};