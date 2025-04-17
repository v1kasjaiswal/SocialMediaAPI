import logger from "../utils/logger.util.js";

const loggerMiddleware = (req, res, next) => {
    logger.info(`REQ URL: ${req.url} | REQ METHOD: ${req.method} | REQ OGUrl: ${req.originalUrl}`)
    logger.info(`REQ BODY: ${req.body} | REQ IP: ${req.ip} | REQ PATH: ${req.path}`)
    
    next();
}

export default loggerMiddleware;