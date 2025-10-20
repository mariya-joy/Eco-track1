// server/routes/badgeUserRoutes.js
import express from "express";
import { authorizeUser } from "../middleware/authMiddleware.js";
import User from "../models/User.js";

const router = express.Router();

// ✅ Fetch logged-in user's badges
router.get("/my-badges", authorizeUser, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("earnedBadges");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.json({ badges: user.earnedBadges });
  } catch (error) {
    console.error("Error fetching badges:", error);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
