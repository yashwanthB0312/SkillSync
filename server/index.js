import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

import authRoutes from "./src/routes/auth.js";
import quizRoutes from "./src/routes/quizzes.js";
import attemptRoutes from "./src/routes/attempts.js";




dotenv.config();
const app = express();

// middleware
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,               
  })
);
app.use(express.json());

// routes
app.use("/api/auth", authRoutes);
app.use("/api/quizzes", quizRoutes);
app.use("/api/attempts", attemptRoutes);

const PORT = process.env.PORT || 5000;
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("✅ MongoDB connected");
    app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
  })
  .catch((err) => console.error("❌ MongoDB connection failed:", err));
