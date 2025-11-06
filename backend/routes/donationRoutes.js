const express = require("express");
const { createDonation, getAllDonations } = require("../controllers/donationController");

const router = express.Router();

router.post("/", createDonation);
router.get("/", getAllDonations);

module.exports = router;

