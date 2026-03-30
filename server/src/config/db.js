import mongoose from "mongoose";

export let dbConnected = false;

export const connectDB = async () => {
  const uri =
    process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/sdlc-ai-assistant";

  try {
    await mongoose.connect(uri);
    dbConnected = true;
    console.log("MongoDB connected");
  } catch (error) {
    dbConnected = false;
    console.warn("MongoDB unavailable, starting in demo mode");
    console.warn(error.message);
  }
};
