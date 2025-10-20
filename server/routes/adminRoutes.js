import express from "express";
import asyncHandler from "express-async-handler";
import { authorizeUser } from "../middleware/authMiddleware.js";
import { authorizeAdmin } from "../middleware/authorizeAdmin.js";
import User from "../models/User.js";
import EcofriendlyTip from "../models/EcofriendlyTip.js";
import WhoStandard from "../models/WhoStandard.js";

const router = express.Router();

/* ===== USERS ===== */
router.get("/users", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  // Fetch users excluding admins and populate earned badges
  const users = await User.find({ isAdmin: { $ne: true } })
    .select("-password")
    .populate("earnedBadges"); // <-- added
  res.json({ data: users });
}));

/* ===== ECOTIPS ===== */
router.get("/eco-tips", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  const tips = await EcofriendlyTip.find();
  res.json({ data: tips });
}));

router.post("/eco-tips", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  const tip = new EcofriendlyTip(req.body);
  await tip.save();
  res.json({ data: tip });
}));

router.put("/eco-tips/:id", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  const updated = await EcofriendlyTip.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ data: updated });
}));

router.delete("/eco-tips/:id", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  await EcofriendlyTip.findByIdAndDelete(req.params.id);
  res.json({ message: "Eco-tip deleted" });
}));

/* ===== WHO STANDARDS ===== */
router.get("/who-standards", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  const standards = await WhoStandard.find();
  res.json({ data: standards });
}));

router.post("/who-standards", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  const standard = new WhoStandard(req.body);
  await standard.save();
  res.json({ data: standard });
}));

router.put("/who-standards/:id", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  const updated = await WhoStandard.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ data: updated });
}));

router.delete("/who-standards/:id", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  await WhoStandard.findByIdAndDelete(req.params.id);
  res.json({ message: "WHO Standard deleted" });
}));

/* ===== DASHBOARD STATS ===== */
router.get("/stats", authorizeUser, authorizeAdmin, asyncHandler(async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ isAdmin: { $ne: true } });
    const totalEcoTips = await EcofriendlyTip.countDocuments();
    const totalWhoStandards = await WhoStandard.countDocuments();

    res.json({
      users: totalUsers,
      ecoTips: totalEcoTips,
      whoStandards: totalWhoStandards
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching stats", error: error.message });
  }
}));

/* ===== ASSIGN BADGE ===== */
router.post("/assign-badge", async (req, res) => {
  const { userId, badgeId } = req.body;

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (!user.earnedBadges.includes(badgeId)) {
    user.earnedBadges.push(badgeId);
    await user.save();
  }

  // Populate earned badges before sending response
  await user.populate("earnedBadges");

  res.json({ message: "Badge assigned successfully", user });
});

// Remove badge from user
router.post("/remove-badge", async (req, res) => {
  const { userId, badgeId } = req.body;

  const user = await User.findById(userId);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.earnedBadges = user.earnedBadges.filter((b) => b.toString() !== badgeId);
  await user.save();

  res.json({ message: "Badge removed successfully", user });
});


export default router;
