const mongoose = require("mongoose");
const User = require("../models/User");
const bcrypt = require("bcryptjs");

// Connect to MongoDB (update URI if needed)
mongoose
  .connect(process.env.MONGO_URI || "mongodb://localhost:27017/ecommerce", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.log("MongoDB connection error:", err));

// Generate hashed passwords
const adminPassword = bcrypt.hashSync("Admin123", 10);
const demoPassword = bcrypt.hashSync("Demo123", 10);

const users = [
  {
    name: "Admin User",
    email: "admin@gmail.com",
    password: adminPassword,
    isVerified: true,
    isAdmin: true,
  },
  {
    name: "Demo User",
    email: "demo@gmail.com",
    password: demoPassword,
    isVerified: true,
    isAdmin: false,
  },
];

const seedUsers = async () => {
  try {
    // Clear existing users (optional, for fresh seed)
    await User.deleteMany({});
    // Insert users
    await User.insertMany(users);
    console.log("Users seeded successfully");
    process.exit(); // exit after seeding
  } catch (error) {
    console.log("Seeding error:", error);
    process.exit(1);
  }
};

seedUsers();
