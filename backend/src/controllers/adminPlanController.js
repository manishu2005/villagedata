import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export const changeUserPlan = async (req, res) => {
  const { userId, plan } = req.body;

  await prisma.user.update({
    where: { id: userId },
    data: { plan },
  });

  res.json({ success: true });
};