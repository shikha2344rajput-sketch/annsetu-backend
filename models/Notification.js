const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true },
  type: { type: String, default: "info" },
  read: { type: Boolean, default: false },
  foodId: { type: mongoose.Schema.Types.ObjectId, ref: "Food" }
}, { timestamps: true });

module.exports = mongoose.model("Notification", notificationSchema);