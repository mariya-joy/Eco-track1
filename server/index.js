import express from "express";
import dotenv from "dotenv";
dotenv.config();
import helmet from "helmet";
import morgan from "morgan";
import cors from "cors";
import cookieParser from "cookie-parser";

import connectDB from "./config/db.js";
import { generalRouter } from "./routes/main.js";
import adminRoutes from "./routes/adminRoutes.js";
import badgeRoutes from "./routes/badgeRoutes.js";
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(helmet());
app.use(helmet.crossOriginResourcePolicy({ policy: "cross-origin" }));
app.use(morgan("common"));
app.use(cors({
  origin: "http://localhost:3000", // React dev server
  credentials: true,               // allow cookies if needed
}));


// Routes
app.use("/", generalRouter);
app.use("/api/admin", adminRoutes);
app.use("/api/admin/badges", badgeRoutes);
app.use("/api/user", generalRouter);


// Connect to MongoDB
connectDB();

// Start server
const PORT = process.env.PORT || 3011;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
