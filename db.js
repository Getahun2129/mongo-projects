const mongoose = require("mongoose");
const MONGO_URI = "mongodb+srv://getahungoshu1_db_user:<db_password>@testcluster.qbv8ry5.mongodb.net/?appName=TestCluster";

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("MongoDB Connected ");
  } catch (err) {
    console.error("Connection Error ", err);
    process.exit(1);
  }
};

// Create Schema for test
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  age: Number,
});

// Create Model
const User = mongoose.model("User", userSchema);

module.exports = { connectDB, User };