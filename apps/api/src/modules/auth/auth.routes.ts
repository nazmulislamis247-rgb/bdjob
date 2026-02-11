import { Router } from "express";

export const authRouter = Router();

/**
 * POST /auth/register
 * POST /auth/login
 * POST /auth/verify-email
 * POST /auth/forgot-password
 * POST /auth/reset-password
 * POST /auth/refresh
 * POST /auth/logout
 */
authRouter.post("/register", (_req, res) => res.status(201).json({ message: "Register endpoint" }));
authRouter.post("/login", (_req, res) => res.status(200).json({ message: "Login endpoint" }));
authRouter.post("/verify-email", (_req, res) => res.status(200).json({ message: "Verify email endpoint" }));
authRouter.post("/forgot-password", (_req, res) => res.status(200).json({ message: "Forgot password endpoint" }));
authRouter.post("/reset-password", (_req, res) => res.status(200).json({ message: "Reset password endpoint" }));
