import express from "express";
import {
  getCurrentUser,
  login,
  logout,
  register,
} from "../controllers/authController.js";
import { optionalAuth } from "../middleware/requireAuth.js";

const router = express.Router();

// Register route
router.post("/register", register);

// Login route
router.post("/login", login);
router.get("/me", optionalAuth, getCurrentUser);
router.post("/logout", logout);

export default router;