const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(
     "mongodb+srv://Abhinav:8090@cluster0.mvskn1c.mongodb.net/"
    );
    console.log("MongoDB connected");
  } catch (error) {
    console.log(`Error:${error.message}`);
    process.exit(1);
  }
};
module.exports = connectDB;
