const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  specialization: {
    type: String,
    required: true
  },
  consultationFee: {
    type: Number,
    required: true
  },
  onlineFee: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model("Doctor", doctorSchema);