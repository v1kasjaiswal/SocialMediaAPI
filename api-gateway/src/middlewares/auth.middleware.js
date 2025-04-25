// import { verifyJWTToken } from "../../../auth-service/src/utils/jwt.util.js";
import logger from "../utils/logger.util.js";
import jsonwebtoken from "jsonwebtoken";
import essentialCreds from "../validators/creds.validator.js";

const authMiddleware = (req, res, next ) => {
    try {
        const authorizationToken = req.headers.authorization;

        if (!authorizationToken || !authorizationToken.startsWith("Bearer")) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Invalid Authorization Token, Please SignIn Again!"
            })
        }

        const jwtToken = authorizationToken && authorizationToken.split(" ")[1]

        const userInfo = jsonwebtoken.verify(jwtToken, essentialCreds.JWT_SECRET)

        if (!userInfo) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Error: Authorization Token Expired or Invalid, Please SignIn Again!"
            })
        }

        req.userInfo = userInfo

        next();
    }
    catch (err) {
        logger.error("Error: API Gateway Microservice - Internal Server Error")

        if (err instanceof jsonwebtoken.JsonWebTokenError) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Invalid Authorization Token, Please SignIn Again!"
            })
        }

        if (err instanceof jsonwebtoken.TokenExpiredError) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Authorization Token Expired, Please SignIn Again!"
            })
        }

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"
        })
    }
}

export default authMiddleware;