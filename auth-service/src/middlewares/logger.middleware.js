import logger from "../utils/logger.util.js";

const loggerMiddleware = (req, res, next) => {
    logger.info(`REQ URL: ${req.url} || METHOD: ${req.method} || OGUrl: ${req.originalUrl}`);
    logger.info(`REQ BODY: ${req.body} || REQ PATH: ${req.path}`);

    next();
}

export default loggerMiddleware;    