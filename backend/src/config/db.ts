import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

export const connectDB = async (uri?: string) => {
  const mongoUri = uri || process.env.MONGO_URI!;
  if (!mongoUri) throw new Error("MONGO_URI not set");
  await mongoose.connect(mongoUri);
  console.log("MongoDB connected");
};
