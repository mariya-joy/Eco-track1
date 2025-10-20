// ALL ROUTES ARE PROTECTED IN main.js

import express from "express";
import { getUser, userDataTest } from "../controllers/userDataController.js";
import { authorizeUser } from "../middleware/authMiddleware.js";


const router = express.Router();

// Test route
router.get("/test", authorizeUser, userDataTest);

// Get user info
router.get("/get-user", authorizeUser, getUser);



export default router;
