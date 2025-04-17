import logger from "../utils/logger.util.js";

const globalErrorHandler = (err, req, res, next) => {
  logger.error(err.stack); //! Sending Error Stack Back to Logger

  res.status(500).json({
    status: 500,
    success: false,
    message: err.message || "Error: Internal Server Error!",
  });
};

export default globalErrorHandler;