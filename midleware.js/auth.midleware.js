import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token" });

  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    req.user = user; 
    next();
  });
};

export const isAdmin = (req, res, next) => {
  console.log("🚀 ~ req.user?.role:", req.user?.role)
  if (req.user?.role !== "admin") return res.status(403).json({ message: "Admin only" });
  next();
};
