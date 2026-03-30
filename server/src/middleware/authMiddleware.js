import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { dbConnected } from "../config/db.js";
import { findMemoryUserById, sanitizeUser } from "../services/memoryStore.js";

export const protect = async (req, _res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader?.startsWith("Bearer ")) {
    const error = new Error("Not authorized");
    error.statusCode = 401;
    return next(error);
  }

  try {
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret");
    req.user = dbConnected
      ? await User.findById(decoded.id).select("-password")
      : sanitizeUser(findMemoryUserById(decoded.id));

    if (!req.user) {
      const error = new Error("User not found");
      error.statusCode = 401;
      return next(error);
    }

    next();
  } catch (error) {
    error.statusCode = 401;
    next(error);
  }
};
