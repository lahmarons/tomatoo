import mongoose from "mongoose";

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI est absente : copier .env.example vers .env");
  }
  await mongoose.connect(uri);
  console.log("DB connected");
};
