
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const User = require("./models/User");

async function createUser() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "patient@test.com";

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      console.log("Test user already exists!");
      return;
    }

    const hashedPassword = await bcrypt.hash("Patient123", 10);

    await User.create({
      name: "Test Patient",
      email,
      password: hashedPassword,
      role: "patient"
    });

    console.log("Test patient created successfully!");
  } catch (error) {
    console.log(error.message);
  } finally {
    await mongoose.disconnect();
  }
}

createUser();
