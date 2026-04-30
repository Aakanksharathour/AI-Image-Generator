import mongoose from "mongoose";

/**
 * Connects to MongoDB using MONGO_URI from environment.
 */
export async function connectDB() {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) {
    throw new Error("MONGO_URI is not defined in environment variables");
  }
  await mongoose.connect(uri);
  console.log("MongoDB connected");
}
