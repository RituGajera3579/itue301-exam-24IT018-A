
const express = require("express");
const Doctor = require("../models/Doctor");
const { authGuard, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Get all doctors
router.get("/", async (req, res) => {
  try {
    const doctors = await Doctor.find();

    res.status(200).json({
      success: true,
      doctors
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Add doctor
router.post("/", authGuard, authorize("doctor"), async (req, res) => {
  try {
    const { name, specialization, consultationFee, onlineFee } = req.body;

    const doctor = await Doctor.create({
      name,
      specialization,
      consultationFee,
      onlineFee
    });

    res.status(201).json({
      success: true,
      message: "Doctor added successfully",
      doctor
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
