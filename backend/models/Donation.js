const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  title: { type: String, required: true },          // campaign title
  description: { type: String, required: true },    // short info
  goalAmount: { type: Number, required: true },     // fundraising target
  collectedAmount: { type: Number, default: 0 },    // donations collected so far
  createdBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  created_at: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Donation", donationSchema);

