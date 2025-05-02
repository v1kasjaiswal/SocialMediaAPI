import mongoose from "mongoose";
import essentialCreds from "../validators/creds.validator.js";
import logger from "../utils/logger.util.js";

const connectDB = async () => {
  try {
    await mongoose.connect(essentialCreds.DATABASE_URI);

    logger.info("Connected to Database Successfully!");

    console.log("Connected to Database Successfully!");
  } catch (err) {
    console.log(`Error: ${err}`);
  }
};

export default connectDB;
