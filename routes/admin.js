const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const User = require("../models/User");
const Food = mongoose.models.Food || require("../models/Food");
const jwt = require("jsonwebtoken");
// Admin auth middleware
const adminAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token!" });
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "annsetu_secret");
    if (decoded.role !== "admin") return res.status(403).json({ message: "Admin only!" });
    req.user = decoded;
    next();
  } catch {
    res.status(401).json({ message: "Invalid token!" });
  }
};

// GET all users
router.get("/users", adminAuth, async (req, res) => {
  try {
    const users = await User.find().select("-password").sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// DELETE user
router.delete("/users/:id", adminAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    await Food.deleteMany({ donor: req.params.id });
    res.json({ message: "User deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// GET all food posts
router.get("/foods", adminAuth, async (req, res) => {
  try {
    const foods = await Food.find().populate("donor", "name email").sort({ createdAt: -1 });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// DELETE food post
router.delete("/foods/:id", adminAuth, async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: "Food post deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// GET stats
router.get("/stats", adminAuth, async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalDonors = await User.countDocuments({ role: "donor" });
    const totalNGOs = await User.countDocuments({ role: "ngo" });
    const totalFoods = await Food.countDocuments();
    const activeFoods = await Food.countDocuments({ status: "available" });
    const pickedFoods = await Food.countDocuments({ status: "picked" });
    res.json({ totalUsers, totalDonors, totalNGOs, totalFoods, activeFoods, pickedFoods });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});
router.delete("/delete-account", adminAuth, async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    res.json({ message: "Admin account deleted!" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;