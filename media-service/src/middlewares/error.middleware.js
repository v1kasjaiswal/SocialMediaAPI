import logger from "../utils/logger.util.js";

export const globalErrorHandler = (err, req, res, next) => {
  logger.error(`Error: Media Microservice - ${err.stack}`);

  res.status(500).json({
    status: 500,
    success: false,
    message: err.message || "Error: Interna Server Error!",
  });
};

export default globalErrorHandler;
