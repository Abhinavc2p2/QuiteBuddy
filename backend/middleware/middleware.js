const jwt = require("jsonwebtoken");
const User = require("../models/User");

exports.protect = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Please login first" });

  try {
    if (!process.env.JWT_SECRET)
      throw new Error("JWT_SECRET not defined in .env");

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = await User.findById(decoded.id);
    if (!req.user) return res.status(401).json({ message: "User not found" });

    next();
  } catch (error) {
    console.error(error);
    res.status(401).json({ message: "Token invalid or expired. Please login" });
  }
};
