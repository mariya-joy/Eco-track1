// routes/badgeRoutes.js
import express from "express";
import Badge from "../models/Badge.js";
const router = express.Router();

// Get all badges
router.get("/", async (req, res) => {
  const badges = await Badge.find();
  res.json({ data: badges });
});

// Create a badge
router.post("/", async (req, res) => {
  const badge = new Badge(req.body);
  await badge.save();
  res.status(201).json({ data: badge });
});

// Update a badge
router.put("/:id", async (req, res) => {
  const badge = await Badge.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json({ data: badge });
});

// Delete a badge
router.delete("/:id", async (req, res) => {
  await Badge.findByIdAndDelete(req.params.id);
  res.json({ message: "Badge deleted" });
});

export default router;
