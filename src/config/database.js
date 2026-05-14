import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();
export const connectMongoDB = async () => {
  console.log("ENV:===========", process.env.MONGODB_URL);
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.log("error msg:",error);
    process.exit(1);
  }
};