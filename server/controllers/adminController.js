import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";

// Controller for Admin Dashboard stats
const adminDashboardController = asyncHandler(async (req, res) => {
  try {
    // Count all users except the admin
    const usersCount = await User.countDocuments({
      email: { $ne: process.env.ADMIN_EMAIL },
    });

    // Example: you can add more stats like reportsCount etc.
    // const reportsCount = await Report.countDocuments();

    res.status(200).json({
      usersCount,
      // reportsCount
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export { adminDashboardController };
