const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");
require("dotenv").config();

const seedManager = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    const email = "manager@pharmacare.com";
    const existingManager = await User.findOne({ email });

    if (!existingManager) {
      await User.create({
        name: "Admin Manager",
        email: email,
        password: process.env.MANAGER_PASSWORD || "password123", // Will be hashed by pre-save middleware
        phone: "03001234567",
        role: "manager",
      });
      console.log("Manager created successfully!");
    } else {
      console.log("Manager already exists.");
    }
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

seedManager();
