
import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import { Server } from "socket.io";

const userRoom = (userId) => `user:${userId}`;

const acknowledge = (callback, response) => {
  if (typeof callback === "function") {
    callback(response);
  }
};

const getAuthToken = (cookieHeader = "") => {
  const entry = cookieHeader
    .split(";")
    .map((cookie) => cookie.trim())
    .find((cookie) => cookie.startsWith("token="));

  if (!entry) {
    return "";
  }

  try {
    return decodeURIComponent(entry.slice("token=".length));
  } catch {
    return "";
  }
};

const isAllowedOrigin = (origin) => {
  if (!origin) {
    return true;
  }

  const allowedOrigins = new Set([
    "http://localhost:5173",
    "http://127.0.0.1:5173",
    ...(process.env.FRONTEND_URL || "")
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean),
  ]);

  return (
    allowedOrigins.has(origin) ||
    /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin)
  );
};

const attachSocketServer = (httpServer) => {
  const io = new Server(httpServer, {
    cors: {
      origin: (origin, callback) => {
        if (isAllowedOrigin(origin)) {
          callback(null, true);
          return;
        }

        callback(new Error("This origin is not allowed to connect."));
      },
      credentials: true,
    },
  });

  io.use((socket, next) => {
    const token = getAuthToken(socket.handshake.headers.cookie);

    try {
      if (!token || !process.env.JWT_SECRET) {
        throw new Error("Please log in to use chat.");
      }

      const payload = jwt.verify(token, process.env.JWT_SECRET);

      if (typeof payload !== "object" || typeof payload.id !== "string") {
        throw new Error("Your session is invalid.");
      }

      socket.data.userId = payload.id;
      return next();
    } catch {
      return next(new Error("Please log in to use chat."));
    }
  });

  io.on("connection", (socket) => {
    socket.join(userRoom(socket.data.userId));

    socket.on("send_message", (payload, callback) => {
      const senderId = socket.data.userId;

      const receiverId =
        typeof payload?.receiverId === "string"
          ? payload.receiverId.trim()
          : "";

      const content =
        typeof payload?.content === "string"
          ? payload.content.trim()
          : "";

      if (!senderId) {
        acknowledge(callback, {
          success: false,
          message: "Register your user ID before sending messages.",
        });
        return;
      }

      if (
        !receiverId ||
        !mongoose.isValidObjectId(receiverId) ||
        receiverId === senderId ||
        !content ||
        content.length > 2000
      ) {
        acknowledge(callback, {
          success: false,
          message:
            "Enter a valid recipient ID and a message up to 2000 characters.",
        });
        return;
      }

      const recipientRoom = userRoom(receiverId);

      if (!io.sockets.adapter.rooms.get(recipientRoom)?.size) {
        acknowledge(callback, {
          success: false,
          message: "That user is not connected right now.",
        });
        return;
      }

      const message = {
        _id: randomUUID(),
        senderId,
        receiverId,
        content,
        createdAt: new Date().toISOString(),
      };

      io.to(recipientRoom).emit("receive_message", message);

      acknowledge(callback, {
        success: true,
        message,
      });
    });

    socket.on("send_public_message", (value, callback) => {
      const senderId = socket.data.userId;
      const content = typeof value === "string" ? value.trim() : "";

      if (!senderId) {
        acknowledge(callback, {
          success: false,
          message: "Register your user ID before sending messages.",
        });
        return;
      }

      if (!content || content.length > 2000) {
        acknowledge(callback, {
          success: false,
          message: "Enter a message up to 2000 characters.",
        });
        return;
      }

      const message = {
        _id: randomUUID(),
        senderId,
        content,
        createdAt: new Date().toISOString(),
      };

      socket.broadcast.emit("receive_public_message", message);

      acknowledge(callback, {
        success: true,
        message,
      });
    });
  });

  return io;
};

export default attachSocketServer;
