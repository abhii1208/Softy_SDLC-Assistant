import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { dbConnected } from "../config/db.js";
import {
  createMemoryUser,
  findMemoryUserByEmail,
  matchMemoryPassword,
  sanitizeUser
} from "../services/memoryStore.js";

export const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    const existing = dbConnected
      ? await User.findOne({ email })
      : findMemoryUserByEmail(email);
    if (existing) {
      const error = new Error("User already exists");
      error.statusCode = 400;
      throw error;
    }

    const user = dbConnected
      ? await User.create({ name, email, password })
      : await createMemoryUser({ name, email, password });
    const safeUser = dbConnected
      ? { id: user._id, name: user.name, email: user.email }
      : sanitizeUser(user);

    res.status(201).json({
      token: generateToken(user._id),
      user: safeUser
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = dbConnected
      ? await User.findOne({ email })
      : findMemoryUserByEmail(email);

    const passwordMatch = dbConnected
      ? user && (await user.matchPassword(password))
      : user && (await matchMemoryPassword(user, password));

    if (!user || !passwordMatch) {
      const error = new Error("Invalid credentials");
      error.statusCode = 401;
      throw error;
    }

    res.json({
      token: generateToken(user._id),
      user: dbConnected
        ? { id: user._id, name: user.name, email: user.email }
        : sanitizeUser(user)
    });
  } catch (error) {
    next(error);
  }
};
