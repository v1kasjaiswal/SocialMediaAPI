import logger from "../utils/logger.util.js";

const loggerMiddleware = (req, res, next) => {
    try {
        logger.info(`REQ URL: ${req.url} | OG URL: ${req.originalUrl} | REQ METHOD: ${req.method}`)
        logger.info(`REQ BODY: ${req.body} | REQ PATH: ${req.path}`)
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            success: false,
            messae: "Error: Internal Server Error!"
        })
    }
}

export default loggerMiddleware;