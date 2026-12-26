import "dotenv/config";
import { createRequire } from "node:module";
import path from "node:path";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import { logger } from "./src/middleware/logger.js";
import { notFound } from "./src/middleware/notFound.js";
import { errorHandler } from "./src/middleware/errorHandler.js";
import { initDb } from "./src/config/initDb.js";
import { UPLOAD_ROOT } from "./src/config/paths.js";
import authRoutes from "./src/routes/authRoutes.js";
import userRoutes from "./src/routes/userRoutes.js";
import adminRoutes from "./src/routes/adminRoutes.js";
import profileRoutes from "./src/routes/profileRoutes.js";

const require = createRequire(import.meta.url);
if (require("express/package.json").version.startsWith("4")) {
  await import("express-async-errors");
}

const app = express();
const PORT = process.env.PORT || 8000;


app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json());
app.use(cookieParser());
app.use(logger);
// Only profile pictures are public. Template PDFs go through a protected route.
app.use("/uploads/avatars", express.static(path.join(UPLOAD_ROOT, "avatars"), { maxAge: "7d" }));

app.get("/", (req, res) => {
  res.send("EventMuse backend says hello!");
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "The server is healthy",
  });
});

app.get("/api/about", (req, res) => {
  res.json({
    project: "EventMuse: Personal Event Planning Website",
    version: "v1.0.0",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/user", userRoutes);
app.use("/api/admin", adminRoutes);

app.use(notFound);
app.use(errorHandler);

async function start() {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server started at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Could not start the server:", error.message);
    process.exit(1);
  }
}

start();