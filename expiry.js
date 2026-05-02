const Food = require("./models/Food");

const autoExpireFood = async () => {
  try {
    const now = new Date();
    
    // Sirf delete karo — status update nahi
    const result = await Food.deleteMany({
      expiryDate: { $lt: now },
     status: { $in: ["available", "accepted","picked"] }
    });
    
    if (result.deletedCount > 0) {
      console.log(`🗑️ ${result.deletedCount} expired foods deleted!`);
    }
  } catch (err) {
    console.log("Expiry error:", err.message);
  }
};

module.exports = autoExpireFood;