require('dotenv').config();
const { sendFoodAcceptedEmailDonor } = require('./utils/emailService');

sendFoodAcceptedEmailDonor(
  'shikha2344rajput@gmail.com',
  'Shikha',
  'Rice and Dal'
);