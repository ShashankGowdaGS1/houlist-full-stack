import express from "express";

const router = express.Router();

// ✅ Import controllers
import {
  registerUser,
  loginUser,
  getProfile,
} from "../controllers/authController.js";

// ✅ Import middleware
import protect from "../middleware/authMiddleware.js";

// ✅ Routes
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile", protect, getProfile);

// ✅ Export
export default router;