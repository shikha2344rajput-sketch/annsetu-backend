const mongoose = require("mongoose");

const foodSchema = new mongoose.Schema({
  foodItem:   { type: String, required: true },
  quantity:   { type: String, required: true },
  unit:       { type: String, default: "People" },
  address:    { type: String, required: true },
  expiryDate: { type: Date, required: true },
  status:     { 
    type: String, 
    enum: ["available", "accepted", "picked", "expired"], 
    default: "available" 
  },
  location: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
  },
  donor: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    required: true 
  },
 
  ngo: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User", 
    default: null 
  },
  ngoLocation: {
    lat: { type: Number, default: null },
    lng: { type: Number, default: null },
  },
}, { timestamps: true });

module.exports = mongoose.models.Food || mongoose.model("Food", foodSchema);