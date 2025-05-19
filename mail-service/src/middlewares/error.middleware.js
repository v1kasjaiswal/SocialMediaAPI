import logger from "../utils/logger.util.js";

const globalErrorHandler = (err, req, res, next) => {
    logger.error(`Error: Internal Server Error, ${err}`)

    res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Internal Server Error!"
    })
} 

export default globalErrorHandler;