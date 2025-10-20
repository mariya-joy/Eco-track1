import jwt from "jsonwebtoken";
import asyncHandler from "./asyncHandler.js";
import User from "../models/User.js";

const authorizeUser = asyncHandler(async (req, res, next) => {
  let token = req.headers["authorization"] || req.cookies.jwt || req.query.token;

  if (!token) {
    return res.status(403).json({ message: "Access Denied: No token provided" });
  }

  if (token.startsWith("Bearer ")) token = token.slice(7).trim();

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Case 1: If the token payload has "isAdmin", treat it as admin
    if (decoded.isAdmin) {
      req.user = { email: process.env.ADMIN_EMAIL, isAdmin: true };
      return next();
    }

    // Case 2: Otherwise, fetch normal user from DB
    req.user = await User.findById(decoded.userId).select("-password");

    if (!req.user) {
      return res.status(401).json({ message: "Not authorized, user not found" });
    }

    next();
  } catch (error) {
    console.error("Token verification failed:", error.message);
    res.status(401).json({ message: "Not authorized, token invalid or expired" });
  }
});

export { authorizeUser };
