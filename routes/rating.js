const express = require("express");
const router = express.Router();
const Rating = require("../models/Rating");
const auth = require("./auth");

// Rating submit karo
router.post("/", auth, async (req, res) => {
  try {
    const { ngoId, foodId, stars } = req.body;

    // Check — already rated?
    const existing = await Rating.findOne({ 
      donorId: req.user.id, 
      foodId 
    });
    if (existing) {
      return res.status(400).json({ message: "Aap pehle se rate kar chuke hain!" });
    }

    const rating = new Rating({ 
      ngoId, 
      donorId: req.user.id, 
      foodId, 
      stars 
    });
    await rating.save();
    res.json({ message: "Rating save ho gayi!" });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// NGO ki average rating fetch karo
router.get("/:ngoId", async (req, res) => {
  try {
    const ratings = await Rating.find({ ngoId: req.params.ngoId });
    
    const avg = ratings.length
      ? (ratings.reduce((sum, r) => sum + r.stars, 0) / ratings.length).toFixed(1)
      : 0;

    res.json({ 
      average: avg, 
      total: ratings.length 
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;