import "./config/loadEnv.js";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import imageRoutes from "./routes/imageRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(
  cors({
    origin: process.env.CLIENT_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());

// Health check (db field helps debug Atlas / local Mongo issues)
app.get("/api/health", (req, res) => {
  const dbOk = mongoose.connection.readyState === 1;
  res.json({
    ok: true,
    db: dbOk ? "connected" : "disconnected",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api", imageRoutes);

// 404 for unknown API routes
app.use("/api", (req, res) => {
  res.status(404).json({ success: false, message: "Not found" });
});

async function start() {
  app.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });

  try {
    await connectDB();
  } catch (err) {
    console.error("MongoDB connection failed:", err.message || err);
    console.error(
      "Update MONGO_URI in .env (Atlas: correct user/password; URL-encode special chars in the password). API routes that use the DB will error until this is fixed."
    );
  }
}

start();
