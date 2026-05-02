const mongoose = require("mongoose");

const ratingSchema = new mongoose.Schema({
  ngoId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  donorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  foodId: { type: mongoose.Schema.Types.ObjectId, ref: "Food", required: true },
  stars: { type: Number, min: 1, max: 5, required: true }
}, { timestamps: true });

module.exports = mongoose.model("Rating", ratingSchema);