import jsonwebtoken from "jsonwebtoken"
import logger from "../utils/logger.util.js"


const authMiddleware = (req, res, next) => {
    try {
        const authorizedUserId = req.headers["x-user-id"]

        if (!authorizedUserId) {
            logger.error("Error: Post Microservice - Authorized UserId Required")

            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Authorized User Required, Please SignIn Again!"
            })
        }

        req.userInfo = {authorizedUserId}

        next()
    }
    catch (err) {
        logger.error("Error: Post Microservice - Internal Server Error") 
        
        if (err instanceof jsonwebtoken.TokenExpiredError) {
            logger.error("Error: Post Microservice - Token Expired Error") 
            
            return res.status(401).json({
                status: 401,
                success: false,
                message: "Authorization Token Expired, Please SignIn Again!"
            })
        }
        
        if (err instanceof jsonwebtoken.JsonWebTokenError) {
            logger.error("Error: Post Microservice - Invalid Token Error") 

            return res.status(403).json({
                status: 403,
                success: false,
                message: "Error: Invalid Authorization Token!"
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