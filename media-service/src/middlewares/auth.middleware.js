import logger from "../utils/logger.util.js";

const authMiddleware = (req, res, next) => {
  try {
    const authorizedUsedId = req.headers["x-user-id"];

    if (!authorizedUsedId) {
      return res.status(401).json({
        status: 401,
        success: false,
        messsage: "Error: Authorized User Required, Please SignIn Again!",
      });
    }

    req.userId = authorizedUsedId;

    next();
  } catch (err) {
    logger.error(`Error: Media Microservice - ${err}`);

    res.status(500).json({
      status: 500,
      success: false,
      messsage: "Error: Internal Server Error!",
    });
  }
};

export default authMiddleware;
