import mongoose from "mongoose";
import logger from "../utils/logger.util.js";
import essentialCreds from "../validators/creds.validator.js";

const connectDB = async () => {
    try {
        await mongoose.connect(essentialCreds.DATABASE_URI);

        logger.info("Success: Connected to MongoDB Succesfully!");
        console.log("Success: Connected to MongoDB Successfully!");
    }
    catch (err) {
        console.log("Error: Internal Server Error, Unable to Connect to MongoDB");
        logger.error("Error: Internal Server Error, Unable to Connect to MongoDB");
    }
}

export default connectDB;