import mongoose from "mongoose";

const connectMongoDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI;

    if (!mongoUri) {
      throw new Error("MONGODB_URI is missing in environment variables");
    }

    await mongoose.connect(mongoUri);

    console.log("MongoDB Connected Successfully!");

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB Disconnected");
    });

    mongoose.connection.on("error", (error) => {
      console.error("MongoDB Connection Error:", error);
    });
  } catch (error) {
    console.error("MongoDB Connection Failed:", error.message);
    throw error;
  }
};

export default connectMongoDB;
