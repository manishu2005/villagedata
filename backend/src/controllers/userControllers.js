export const getUsers = async (req, res) => {
  try {
    const users = await prisma.user.findMany({
      include: {
        _count: {
          select: { apiLogs: true },
        },
      },
      orderBy: { createdAt: "desc" },
    });

    const formatted = users.map(u => ({
      id: u.id,
      email: u.email,
      bussinessName: u.bussinessName,
      plan: u.plan,
      status: u.status,
      requestCount: u._count.apiLogs,
      createdAt: u.createdAt,
      lastActive: u.lastActive,
    }));

    res.json({
      success: true,
      data: formatted,
    });
  } catch (err) {
    res.status(500).json({ success: false });
  }
};