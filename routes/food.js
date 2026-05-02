const express = require("express");
const router = express.Router();
const jwt = require("jsonwebtoken");
const Food = require("../models/Food");
const Notification = require("../models/Notification");
const User = require("../models/User");
const { sendFoodAcceptedEmailDonor, sendFoodAcceptedEmailNGO, sendFoodPickedEmailDonor } = require("../utils/emailService");

const auth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "No token!" });
  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET || "annsetu_secret");
    next();
  } catch {
    res.status(401).json({ message: "Invalid token!" });
  }
};

router.post("/post", auth, async (req, res) => {
  try {
    const { foodItem, quantity, unit, expiryHours, address, lat, lng } = req.body;
    const expiryDate = new Date(Date.now() + expiryHours * 3600000);
    const food = new Food({ 
      foodItem, quantity, unit, address, expiryDate, 
      donor: req.user.id,
      location: { lat, lng }
    });
    await food.save();
    res.status(201).json({ message: "Food posted successfully!", food });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.get("/my-posts", auth, async (req, res) => {
  try {
    // Sirf picked nahi — baaki sab dikhao
    const posts = await Food.find({ 
      donor: req.user.id,
      status: { $ne: "picked" }
    }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.delete("/delete/:id", auth, async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: "Deleted successfully!" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.get("/available", auth, async (req, res) => {
  try {
    const foods = await Food.find({ 
      status: "available", 
      expiryDate: { $gt: new Date() } 
    }).populate("donor", "name email").sort({ createdAt: -1 });
    res.json(foods);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.put("/accept/:id", auth, async (req, res) => {
  try {
    const { ngoLat, ngoLng } = req.body;
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { status: "accepted", ngo: req.user.id, ngoLocation: { lat: ngoLat, lng: ngoLng } },
      { new: true }
    );

    const donor = await User.findById(food.donor);
    const ngo = await User.findById(req.user.id);

    await Notification.create({
      userId: food.donor,
      message: `Your food "${food.foodItem}" has been accepted by an NGO! 🎉`,
      type: "accepted",
      foodId: food._id
    });

    await sendFoodAcceptedEmailDonor(donor.email, donor.name, food.foodItem);
    await sendFoodAcceptedEmailNGO(ngo.email, ngo.name, food.foodItem, food.address, donor.name);

    res.json({ message: "Food accepted!", food });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.put("/picked/:id", auth, async (req, res) => {
  try {
    const food = await Food.findByIdAndUpdate(
      req.params.id,
      { status: "picked" },
      { new: true }
    );

    const donor = await User.findById(food.donor);
    await sendFoodPickedEmailDonor(donor.email, donor.name, food.foodItem);

    res.json({ message: "Marked as picked!", food });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

// ✅ Rating submit hone ke baad food delete karo
router.delete("/after-rating/:id", auth, async (req, res) => {
  try {
    await Food.findByIdAndDelete(req.params.id);
    res.json({ message: "Food deleted after rating!" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.get("/my-accepted", auth, async (req, res) => {
  try {
    const posts = await Food.find({ 
      ngo: req.user.id,
      status: { $ne: "available" }
    }).populate("donor", "name email").sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

router.put("/live-location/:id", auth, async (req, res) => {
  try {
    const { lat, lng } = req.body;
    await Food.findByIdAndUpdate(req.params.id, {
      ngoLocation: { lat, lng }
    });
    res.json({ message: "Location updated!" });
  } catch (err) {
    res.status(500).json({ message: "Server error: " + err.message });
  }
});

module.exports = router;