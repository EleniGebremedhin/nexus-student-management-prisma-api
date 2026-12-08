import express from "express";
import {
  register,
  login,
  getMe,
  logout,
} from "../controllers/authController.js";
import { validateAuth } from "../middleware/validateAuth.js";
import { authenticate } from "../middleware/authMiddleware.js";
import { registerSchema, loginSchema } from "../validators/authValidator.js";

const router = express.Router();

router.post("/register", validateAuth(registerSchema), register);
router.post("/login", validateAuth(loginSchema), login);
router.get("/me", authenticate, getMe);
router.post("/logout", authenticate, logout);

export default router;
