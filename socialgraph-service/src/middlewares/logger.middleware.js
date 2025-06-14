import logger from "../utils/logger.util.js";

const loggerMiddleware = async (req, res, next) => {
    logger.info(`REQ URL: ${req.url} | REQ PATH: ${req.path} | REQ METHOD: ${req.method}`);
    logger.info(`REQ OGUrl: ${req.originalUrl} | REQ BODY: ${req.body}`);

    next();
}

export default loggerMiddleware;