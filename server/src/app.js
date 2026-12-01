import "dotenv/config";
import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import authRoutes from "./routes/auth.js";
import workoutRoutes from "./routes/workouts.js";

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_, res) => res.json({ ok: true, service: "winter-arc-api" }));
app.use("/api/auth", authRoutes);
app.use("/api/workouts", workoutRoutes);

const port = process.env.PORT || 5000;
mongoose.connect(process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/winter_arc")
  .then(() => app.listen(port, () => console.log(`API listening on :${port}`)))
  .catch(err => { console.error("MongoDB connection failed:", err.message); process.exit(1); });
