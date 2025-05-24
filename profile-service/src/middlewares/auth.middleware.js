import logger from "../utils/logger.util.js";

const authMiddleware = (req, res, next) => {
    try {
        const userId = req.headers["x-user-id"];

        if (!userId) {
            logger.error("Error: Authorized User Required, Please SignIn Again!")

            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Authorized User Required, Please SignIn Again!"
            })
        }

        req.userId = userId

        next()
    }
    catch (err) {
        logger.error(`Error: Internal Server Error, ${err}`)

        res.status(500).json({
            status: 500,
            success: false,
            message: `Error: Internal Server Error! ${err}`
        })
    }
}

export default authMiddleware;