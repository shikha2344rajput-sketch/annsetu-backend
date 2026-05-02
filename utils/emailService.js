const nodemailer = require("nodemailer");
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "SET" : "NOT SET");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Donor ko email — food accept hone par
const sendFoodAcceptedEmailDonor = async (donorEmail, donorName, foodItem) => {
  try {
    await transporter.sendMail({
      from: `"Annsetu 🍱" <${process.env.EMAIL_USER}>`,
      to: donorEmail,
      subject: "Your Food Donation Has Been Accepted! 🎉",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9fafb; padding: 32px; border-radius: 16px;">
          <h1 style="color: #16a34a; font-size: 28px;">Annsetu 🍱</h1>
          <h2 style="color: #111827;">Great News, ${donorName}! 🎉</h2>
          <p style="color: #4b5563; font-size: 16px;">Your food donation <strong>"${foodItem}"</strong> has been accepted by an NGO!</p>
          <div style="background: #dcfce7; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="color: #16a34a; font-weight: bold; margin: 0;">🚚 NGO is on the way to pick up your donation!</p>
          </div>
          <p style="color: #6b7280; font-size: 14px;">Thank you for your generosity. Your donation will help feed many people in need.</p>
          <p style="color: #6b7280; font-size: 14px;">— Team Annsetu ❤️</p>
        </div>
      `,
    });
    console.log("✅ Donor email sent!");
  } catch (err) {
    console.log("❌ Donor email error:", err.message);
  }
};

// NGO ko email — accept karne par confirmation
const sendFoodAcceptedEmailNGO = async (ngoEmail, ngoName, foodItem, address, donorName) => {
  try {
    await transporter.sendMail({
      from: `"Annsetu 🍱" <${process.env.EMAIL_USER}>`,
      to: ngoEmail,
      subject: "Food Pickup Confirmed! 🚚",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9fafb; padding: 32px; border-radius: 16px;">
          <h1 style="color: #2563eb; font-size: 28px;">Annsetu 🍱</h1>
          <h2 style="color: #111827;">Pickup Confirmed, ${ngoName}! 🚚</h2>
          <p style="color: #4b5563; font-size: 16px;">You have accepted the food donation <strong>"${foodItem}"</strong>.</p>
          <div style="background: #dbeafe; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="color: #1d4ed8; font-weight: bold; margin: 0 0 8px;">📍 Pickup Details:</p>
            <p style="color: #1e40af; margin: 0;">📦 Food: ${foodItem}</p>
            <p style="color: #1e40af; margin: 4px 0;">📍 Address: ${address}</p>
            <p style="color: #1e40af; margin: 4px 0;">👤 Donor: ${donorName}</p>
          </div>
          <p style="color: #6b7280; font-size: 14px;">Please pick up the food as soon as possible before it expires.</p>
          <p style="color: #6b7280; font-size: 14px;">— Team Annsetu ❤️</p>
        </div>
      `,
    });
    console.log("✅ NGO email sent!");
  } catch (err) {
    console.log("❌ NGO email error:", err.message);
  }
};

// Donor ko email — food picked up hone par
const sendFoodPickedEmailDonor = async (donorEmail, donorName, foodItem) => {
  try {
    await transporter.sendMail({
      from: `"Annsetu 🍱" <${process.env.EMAIL_USER}>`,
      to: donorEmail,
      subject: "Your Food Has Been Picked Up! ✅",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #f9fafb; padding: 32px; border-radius: 16px;">
          <h1 style="color: #16a34a; font-size: 28px;">Annsetu 🍱</h1>
          <h2 style="color: #111827;">Mission Complete, ${donorName}! ✅</h2>
          <p style="color: #4b5563; font-size: 16px;">Your food donation <strong>"${foodItem}"</strong> has been successfully picked up by the NGO!</p>
          <div style="background: #dcfce7; border-radius: 12px; padding: 20px; margin: 24px 0;">
            <p style="color: #16a34a; font-weight: bold; margin: 0;">🎉 Your donation will now reach people in need!</p>
          </div>
          <p style="color: #6b7280; font-size: 14px;">Thank you for making a difference. Please keep donating! 🙏</p>
          <p style="color: #6b7280; font-size: 14px;">— Team Annsetu ❤️</p>
        </div>
      `,
    });
    console.log("✅ Picked up email sent!");
  } catch (err) {
    console.log("❌ Picked email error:", err.message);
  }
};

module.exports = { sendFoodAcceptedEmailDonor, sendFoodAcceptedEmailNGO, sendFoodPickedEmailDonor };