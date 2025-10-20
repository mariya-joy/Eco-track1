import asyncHandler from "../middleware/asyncHandler.js";
import EcofriendlyTip from "../models/ecofriendlyTip.js";

// Test route
const ecofriendlyTipsTest = asyncHandler(async (req, res) => {
  res.status(200).json({ message: "ROUTE /eco-tips/test IS WORKING" });
});

// Create multiple tips (admin only)
const createMultipleEcofriendlyTips = async (req, res) => {
  if (req.user?.email !== process.env.ADMIN_EMAIL) {
    return res.status(403).json({ message: "Admin access only" });
  }

  try {
    const { tips } = req.body;
    if (!Array.isArray(tips)) {
      return res.status(400).json({ message: "Tips should be an array" });
    }

    const createdTips = [];
    for (const tip of tips) {
      const { title, content, type } = tip;
      const newTip = new EcofriendlyTip({ title, content, type });
      const savedTip = await newTip.save();
      createdTips.push(savedTip);
    }

    res.status(201).json({ message: "Tips added successfully", data: createdTips });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get random multiple tips
const getRandomEcofriendlyTips = async (req, res) => {
  const lim = 30;
  try {
    const randomTips = await EcofriendlyTip.aggregate([
      { $match: {} },
      { $addFields: { randomValue: { $rand: {} } } },
      { $sort: { randomValue: 1 } },
      { $limit: lim },
    ]);

    if (!randomTips.length) {
      return res.status(200).json({ message: "No tips found in the database", data: [] });
    }

    res.status(200).json({ message: `${randomTips.length} Random Ecofriendly Tips`, data: randomTips });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

// Get a single random tip
const getRandomOneTip = async (req, res) => {
  try {
    const [tip] = await EcofriendlyTip.aggregate([
      { $match: {} },
      { $addFields: { randomValue: { $rand: {} } } },
      { $sort: { randomValue: 1 } },
      { $limit: 1 },
    ]);

    if (!tip) {
      return res.status(200).json({ message: "No tips found", data: null });
    }

    res.status(200).json({ message: "Random tip", data: tip });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

export {
  ecofriendlyTipsTest,
  createMultipleEcofriendlyTips,
  getRandomEcofriendlyTips,
  getRandomOneTip,
};
