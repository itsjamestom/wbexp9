const Donation = require("../models/Donation");

// create a new donation campaign
const createDonation = async (req, res) => {
  try {
    const { title, description, goalAmount } = req.body;
    if (!title || !description || !goalAmount) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const donation = new Donation({
      title,
      description,
      goalAmount,
      createdBy: req.body.userId, // passed from frontend
    });

    await donation.save();
    res.status(201).json({ message: "Donation campaign created!", donation });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// get all campaigns
const getAllDonations = async (req, res) => {
  try {
    const donations = await Donation.find().populate("createdBy", "full_name email");
    res.status(200).json(donations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createDonation, getAllDonations };

