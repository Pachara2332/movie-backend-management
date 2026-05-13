import { Router } from "express";

import { authMiddleware } from "../../middlewares/auth.middleware";
import { getCurrentUser, login, logout, register } from "./auth.controller";

const router = Router();

router.post("/login", login);
router.post("/register", register);
router.get("/me", authMiddleware, getCurrentUser);
router.post("/logout", logout);

export default router;
