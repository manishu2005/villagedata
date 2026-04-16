import jwt from 'jsonwebtoken'
export const verifyJWT = (req, res, next) => {
    console.log("header",req.headers)
  const authHeader = req.headers.authorization || req.headers.Authorization;

  if (!authHeader) {
    return res.status(401).json({ message: "NO_TOKEN" });
  }

  const token = authHeader.split(" ")[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    console.log("JWT ERROR:", err.message); //  add this
    return res.status(401).json({ message: "INVALID_TOKEN" });
  }
};