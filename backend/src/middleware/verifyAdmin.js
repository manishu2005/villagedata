export const verifyAdmin = (req, res, next) => {
  if (req.user.role !== "ADMIN") {
     return res.status(403).json({
      success: false,
      message: "ADMIN_ONLY",
    });
  }
  next();
};