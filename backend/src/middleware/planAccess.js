export const checkStateAccess = async (req, res, next) => {
  const userId = req.user.id;
  const requestedStateId = req.query.stateId; // The state they are trying to query

  if (!requestedStateId) {
    return res.status(400).json({ message: "STATE_ID_REQUIRED" });
  }

  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: { stateAccess: true }
  });

  const plan = PLAN_LIMITS[user.plan];

  // 1. If the plan allows ALL states, proceed immediately
  if (plan.states === "ALL") {
    return next();
  }

  // 2. Check if the specific requested state is in their allowed list
  const hasAccess = user.stateAccess.some(
    (access) => access.stateId === parseInt(requestedStateId)
  );

  if (!hasAccess) {
    return res.status(403).json({
      message: "ACCESS_DENIED_TO_STATE",
      hint: `Your ${user.plan} plan only allows access to ${plan.states} specific state(s).`
    });
  }

  next();
};