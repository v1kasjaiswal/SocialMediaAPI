import logger from "../utils/logger.util.js"

const globalErrorHandler = async (err, req, res, next) => {
    logger.error(`Error: ${err.stack}`)
    
    res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Internal Server Error!"+err
    })
}

export default globalErrorHandler;