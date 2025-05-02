import logger from "../utils/logger.util.js";
import jsonwebtoken from "jsonwebtoken";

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

    if (err instanceof jsonwebtoken.JsonWebTokenError) {
      return res.status(500).json({
        status: 403,
        success: false,
        messsage: "Error: Invalid Authorization Token!",
      });
    }

    if (err instanceof jsonwebtoken.TokenExpiredError) {
      return res.status(401).json({
        status: 401,
        success: false,
        messsage:
          "Error: Authorization Token Expired Again, Please SignIn Again!",
      });
    }

    res.status(500).json({
      status: 500,
      success: false,
      messsage: "Error: Internal Server Error!",
    });
  }
};

export default authMiddleware;
