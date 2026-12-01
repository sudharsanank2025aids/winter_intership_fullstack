import dotenv from "dotenv";
import express from "express";
import connectDB from "./Config/db.js";
import taskRoutes from "./routes/taskRoutes.js";
import errorHandler from "./routes/middleware/errorMiddleware.js";

dotenv.config();

const app = express();
const port = process.env.PORT || 5000;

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
  const isLocalFrontend =
    typeof origin === "string" &&
    /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);

  if (allowedOrigins.has(origin) || isLocalFrontend) {
    res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
  }

  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.use(errorHandler);

async function startServer() {
  await connectDB();

  app.listen(port, () => {
    console.log(`Backend server listening on port ${port}.`);
  });
}

startServer().catch((error) => {
  console.error("Failed to start backend:", error.message);
  process.exit(1);
});