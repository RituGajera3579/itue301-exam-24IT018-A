
require("dotenv").config();

const mongoose = require("mongoose");
const Doctor = require("./models/Doctor");

const doctors = [
  {
    name: "Dr. Rahul Sharma",
    specialization: "Cardiologist",
    consultationFee: 800,
    onlineFee: 500
  },
  {
    name: "Dr. Priya Patel",
    specialization: "Dermatologist",
    consultationFee: 600,
    onlineFee: 400
  },
  {
    name: "Dr. Amit Shah",
    specialization: "General Physician",
    consultationFee: 500,
    onlineFee: 300
  }
];

const seedDoctors = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Doctor.deleteMany({});
    await Doctor.insertMany(doctors);

    console.log("Doctors added successfully!");

  } catch (error) {
    console.log("Seed Error:", error.message);
  } finally {
    await mongoose.disconnect();
  }
};

seedDoctors();
