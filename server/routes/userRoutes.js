import express from "express";
import { getUserBadges } from "../controllers/userController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";


const router = express.Router();

// GET /api/user/badges
router.get("/badges", authMiddleware, getUserBadges);

export default router;
