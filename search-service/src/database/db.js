import mongoose from "mongoose";
import logger from "../utils/logger.util.js";
import essentialCreds from "../validators/creds.validator.js";

const connectDB = async () => {
    try {
        await mongoose.connect(essentialCreds.DATABASE_URI)
        
        console.log("Success: Connected to MongoDB");
        logger.info("Success: Connected to MongoDB");
    }
    catch (err) {
        console.log("Error: Unable to Connect to MongoDB"+err);
        logger.error("Error: Unable to Connect to MongoDB");
    }
}

export default connectDB;