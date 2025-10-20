import asyncHandler from "../middleware/asyncHandler.js";
import { standardCarbonValues } from "../utils/standardVals.js";
import { isValidDate } from "../utils/validDateChecker.js";
import User from "../models/User.js";

// Test route
const carbonTest = asyncHandler(async (req, res) => {
  res.status(200).json({ message: `ROUTE carbonTest IS WORKING` });
});

// Save daily carbon data
const saveCarbonData = asyncHandler(async (req, res) => {
  try {
    const {
      year,
      month,
      day,
      mileage,
      isPublicTransport,
      numPassengers,
      distTravelled,
      others,
      // New appliance fields
      acHours,
      acPeople,
      fanHours,
      fanPeople,
      lightHours,
      lightPeople,
      otherHours,
      otherPeople,
    } = req.body;

    if (!isValidDate(year, month, day)) {
      return res.status(400).json({ message: "Invalid year, month or day" });
    }

    const passengers = isPublicTransport ? numPassengers : 1;
    const transport = ((distTravelled / mileage) * 2.37) / passengers;

    // Calculate per-person electricity usage
    const electricity =
      (acHours / (acPeople || 1)) * 0.83 +
      (fanHours / (fanPeople || 1)) * 0.83 +
      (lightHours / (lightPeople || 1)) * 0.83 +
      (otherHours / (otherPeople || 1)) * 0.83;

    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const existingDataIndex = user.carbonFootprint.findIndex(
      (data) => data.year === year && data.month === month && data.day === day
    );

    const categories = {
      transport,
      electricity,
      others,
    };

    const appliances = {
      acHours,
      acPeople,
      fanHours,
      fanPeople,
      lightHours,
      lightPeople,
      otherHours,
      otherPeople,
    };

    if (existingDataIndex !== -1) {
      // Update existing
      user.carbonFootprint[existingDataIndex].categories = categories;
      user.carbonFootprint[existingDataIndex].appliances = appliances;
    } else {
      // Add new daily data
      user.carbonFootprint.push({
        year,
        month,
        day,
        categories,
        appliances,
      });
    }

    await user.save();
    res.status(200).json({ message: "Carbon data saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get carbon stats for a month
const getCarbonStats = asyncHandler(async (req, res) => {
  try {
    const { year, month } = req.params;

    if (!isValidDate(year, month)) {
      return res.status(400).json({ message: "Invalid year or month" });
    }

    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const carbonDataForMonth = user.carbonFootprint.filter(
      (data) => data.year == year && data.month == month
    );

    // Prepare daily and category totals
    const daily = carbonDataForMonth.map((entry) => ({
      day: entry.day,
      categories: entry.categories,
      appliances: entry.appliances,
      total: Object.values(entry.categories).reduce((a, b) => a + b, 0),
    }));

    const monthlyTotal = daily.reduce((acc, d) => acc + d.total, 0);

    const categories = carbonDataForMonth.reduce((acc, entry) => {
      Object.entries(entry.categories).forEach(([key, value]) => {
        acc[key] = (acc[key] || 0) + value;
      });
      return acc;
    }, {});

    const totalStandardValues = Object.values(standardCarbonValues).reduce(
      (acc, val) => acc + val,
      0
    );

    const isGood = totalStandardValues - monthlyTotal > 0;
    const percentageIncDec =
      (Math.abs(totalStandardValues - monthlyTotal) / totalStandardValues) * 100;

    res.status(200).json({
      monthlyTotal,
      categories,
      daily,
      totalStandardValues,
      isGood,
      percentageIncDec,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// Get last 12 months carbon data
const getPrevTwelveMonthData = asyncHandler(async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) return res.status(404).json({ message: "User not found" });

    const currentDate = new Date();
    let year = currentDate.getFullYear();
    let month = currentDate.getMonth() + 1;

    const monthlyCarbonFootprints = [];

    for (let i = 0; i < 12; i++) {
      const carbonData = user.carbonFootprint.filter(
        (data) => data.year === year && data.month === month
      );

      const total = carbonData.reduce(
        (acc, entry) =>
          acc + Object.values(entry.categories).reduce((a, b) => a + b, 0),
        0
      );

      monthlyCarbonFootprints.unshift({ year, month, total });

      if (month === 1) {
        year--;
        month = 12;
      } else {
        month--;
      }
    }

    res.status(200).json({ monthlyCarbonFootprints });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

export { carbonTest, getCarbonStats, getPrevTwelveMonthData, saveCarbonData };
