import User from "../models/User.js";

export const getUserBadges = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("earnedBadges");
    if (!user) return res.status(404).json({ message: "User not found" });

    res.json(user.earnedBadges);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};
