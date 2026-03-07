import { Router, Request, Response } from "express";
import {
  registerHandler,
  loginHandler,
  logoutHandler,
} from "../controller/auth-controller";
import { authMiddleware } from "../middleware/auth-middleware";

const router = Router();

// @route   POST /api/auth/register
// @desc    Register a new user
// @access  Public
router.post("/register", registerHandler);

// @route   POST /api/auth/login
// @desc    Authenticate user and return token
// @access  Public
router.post("/login", loginHandler);

// @route   POST /api/auth/logout
// @desc    Logout user and clear session
// @access  Private
router.post("/logout", authMiddleware, logoutHandler);

export default router;
