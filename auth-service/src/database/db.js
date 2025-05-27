import mongoose from "mongoose";
import logger from "../utils/logger.util.js";
import essenstialCreds from "../validators/creds.validator.js";

const connectDB = async () => {
    try {
        await mongoose.connect(essenstialCreds.DATABASE_URI);
        console.log("Connected to MongoDB!");
        logger.info("Connected to MongoDB Database")
    }
    catch (err) {
        console.log(`Error: ${err}`)
        logger.warn(err.message, "Error: Unable to Connect to MongoDB")
    }
}

export default connectDB;