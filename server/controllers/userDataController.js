// ALL CONTROLLERS ARE PROTECTED

import asyncHandler from "../middleware/asyncHandler.js";
import User from "../models/User.js";

// ----- Test route -----
const userDataTest = asyncHandler(async (req, res) => {
  res.status(200).json({ message: "ROUTE /userdata/test IS WORKING" });
});

// ----- Get user info -----
const getUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const { password, ...userWithoutPassword } = user.toObject();
  res.status(200).json({ user: userWithoutPassword });
});

export { userDataTest, getUser };
