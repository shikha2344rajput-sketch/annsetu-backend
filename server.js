const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Models pehle load karo
require('./models/Food');
require('./models/User');
require('./models/Rating');

// Routes
const authRoutes = require('./routes/auth');
const foodRoutes = require('./routes/food');
const adminRoutes = require('./routes/admin');
const notificationRoutes = require('./routes/notifications');
const ratingRoutes = require('./routes/rating');

app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/rating', ratingRoutes);

app.get('/api/test-mongo', (req, res) => {
  res.json({ status: "MongoDB connected" });
});

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("✅ MongoDB connected successfully");
  const autoExpireFood = require('./expiry');
  autoExpireFood();
  setInterval(autoExpireFood, 60000);
})
.catch(err => console.log(err));

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});