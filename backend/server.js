
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";
import { createServer } from "node:http";
import connectDB from "./Config/db.js";
import aiRoutes from "./routes/airoutes.js";
import authRoutes from "./routes/authRoutes.js";
import taskRoutes from "./routes/taskRoutes.js";
import errorHandler from "./routes/middleware/errorMiddleware.js";
import attachSocketServer from "./socket.js";

dotenv.config();

const app = express();
const server = createServer(app);
const port = process.env.PORT || 5000;

// Socket.IO
attachSocketServer(server);

// CORS Configuration
app.use((req, res, next) => {
  const allowedOrigins = new Set([
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    ...(process.env.FRONTEND_URL || "")
      .split(",")
      .map((origin) => origin.trim())
      .filter(Boolean),
  ]);

  const origin = req.headers.origin;

  if (origin && allowedOrigins.has(origin)) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Access-Control-Allow-Credentials", "true");
    res.setHeader("Vary", "Origin");
  }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, PUT, DELETE, OPTIONS"
  );

  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type, Authorization"
  );

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// Middleware
app.use(express.json());

// Root Route - Backend Status
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Full Stack Backend is Running!",
    status: "Online",
    database:
      mongoose.connection.readyState === 1
        ? "Connected"
        : "Disconnected",
    services: {
      authentication: "Active",
      ai: "Active",
      tasks: "Active",
    },
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/tasks", taskRoutes);

// Error Handler
app.use(errorHandler);

// Start Server
async function startServer() {
  await connectDB();

  server.listen(port, () => {
    console.log(`Backend server listening on port ${port}.`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start backend:", error.message);
  process.exit(1);
});
