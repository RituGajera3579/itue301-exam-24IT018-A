
const express = require("express");
const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");
const { authGuard, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

// Book Appointment
router.post("/", authGuard, authorize("patient"), async (req, res) => {
  try {
    const { doctorId, date, visitType } = req.body;

    if (!doctorId || !date || !visitType) {
      return res.status(400).json({
        success: false,
        message: "All fields are required"
      });
    }

    if (!["online", "in-person"].includes(visitType)) {
      return res.status(400).json({
        success: false,
        message: "Invalid visit type"
      });
    }

    const appointmentDate = new Date(date);

    if (isNaN(appointmentDate.getTime()) || appointmentDate <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid future date"
      });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found"
      });
    }

    // Check appointment conflict
    const existingAppointment = await Appointment.findOne({
      doctor: doctorId,
      date: appointmentDate,
      status: "Booked"
    });

    if (existingAppointment) {
      return res.status(409).json({
        success: false,
        message: "Doctor is already booked at this time"
      });
    }

    const fee = visitType === "online"
      ? doctor.onlineFee
      : doctor.consultationFee;

    const appointment = await Appointment.create({
      patient: req.user.id,
      doctor: doctorId,
      date: appointmentDate,
      visitType,
      fee
    });

    res.status(201).json({
      success: true,
      message: "Appointment booked successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Get Patient Appointments
router.get("/", authGuard, authorize("patient"), async (req, res) => {
  try {
    const appointments = await Appointment.find({
      patient: req.user.id
    })
      .populate("doctor", "name specialization")
      .sort({ date: 1 });

    res.status(200).json({
      success: true,
      appointments
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

// Cancel Appointment
router.patch("/:id/cancel", authGuard, authorize("patient"), async (req, res) => {
  try {
    const appointment = await Appointment.findOne({
      _id: req.params.id,
      patient: req.user.id
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found"
      });
    }

    if (appointment.status === "Cancelled") {
      return res.status(400).json({
        success: false,
        message: "Appointment is already cancelled"
      });
    }

    appointment.status = "Cancelled";
    await appointment.save();

    res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully",
      appointment
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
});

module.exports = router;
