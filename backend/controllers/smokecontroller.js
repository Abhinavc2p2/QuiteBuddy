const SmokeLog = require("../models/Smoker");

const { calculateHealth } = require("../utils/healthcalculator");

exports.logsmoke = async (req, res) => {
  try {
    const { count } = req.body;
    const smoke = await SmokeLog.create({
      user: req.user._id,
      count: count || 1,
    });
    res.status(200).json(smoke);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getallsmokelog = async (req, res) => {
  try {
    const logs = await SmokeLog.find({ user: req.user._id }).sort({ date: -1 });
    res.json(logs);
  } catch (error) {
    res.status(200).json({ message: error.message });
  }
};

exports.getHealthanalysis = async (req, res) => {
  try {
    const logs = await SmokeLog.find({ user: req.user._id });
    const result = calculateHealth(logs);
    res.json(result);
  } catch (error) {
    console.error("Health analysis error:", error);
    res.status(500).json({ message: "Error fetching the analysis" });
  }
};
