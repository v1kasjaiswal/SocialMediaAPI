import logger from "../utils/logger.util.js";

const globalErrorHandler = (err, req, res, next) => {
    res.status(500).json({
        status: 500,
        success: false, 
        message: "Error: Internal Server Error!"
    })

    logger.error(`Error: Internal Server Error! ${err}`);
    console.log(`Error: Internal Server Error! ${err}`);
}

export default globalErrorHandler;