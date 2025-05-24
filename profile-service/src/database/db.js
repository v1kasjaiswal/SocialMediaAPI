import mongoose from "mongoose";
import logger from "../utils/logger.util.js";
import essentialCreds from "../validators/creds.validator.js";

const connectDB = async () => {
    try {
        await mongoose.connect(essentialCreds.DATABASE_URI);

        logger.info(`Connected to MongoDB Successfully!`)
    }
    catch (err) {
        logger.error(`Error: Unable to Connect MongoDB! ${err}`)
    }
}

export default connectDB;