import mongoose from "mongoose";

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!mongoUri) {
    console.error(
      "Database connection error: missing MongoDB URI. Set MONGODB_URI (or MONGO_URI) in backend/.env."
    );
    return false;
  }

  try {
    await mongoose.connect(mongoUri, {
      dbName: process.env.MONGODB_DB || "appointy",
      serverSelectionTimeoutMS: 5000,
    });
    console.log("Database Connected");
    return true;
  } catch (error) {
    console.error("Database connection error:", error);
    return false;
  }
};

export default connectDB;
