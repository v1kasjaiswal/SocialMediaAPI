import logger from "./logger.util.js";

const proxyOptioons = {
    proxyReqPathResolver: (req) => {
            return req.originalUrl.replace("/v1", "/api")
        },
    proxyErrorHandler: (err, res, next) => {
        logger.warn(`Error: ${err}`)

        res.status(500).json({
            status: 500,
            success: false,
            message: err.message || "Error: Internal Server Error"
        })
    }
}

export default proxyOptioons;