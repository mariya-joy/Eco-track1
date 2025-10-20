import express from "express";
import {
  createMultipleEcofriendlyTips,
  getRandomEcofriendlyTips,
  getRandomOneTip,
  ecofriendlyTipsTest,
} from "../controllers/ecofriendlyTipsController.js";

const router = express.Router();

router.get("/test", ecofriendlyTipsTest);
router.post("/create-multiple", createMultipleEcofriendlyTips);
router.get("/get-random", getRandomEcofriendlyTips);
router.get("/get-one", getRandomOneTip);

export default router;
