import logger from "../utils/logger.util.js"
import proxy from "express-http-proxy"
import essentialCreds from "../validators/creds.validator.js";

const apiProxyMiddleware = proxy( essentialCreds.AUTH_SERVICE_URL, {
    proxyReqPathResolver: (req) => {
        return req.originalUrl.replace("/v1", "/api")
    },
    proxyErrorHandler: (err, res, next) => {
        logger.warn(`Error: ${err.message} ${err}`)

        res.status(500).json({
            status: 500,
            success: false,
            message: err.message || "Error: Internal Server Error"
        })
    },
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userData, userRes) => {
        logger.info(`Response Received From Auth Microservice ${proxyRes.statusCode}`)

        return proxyResData
    }
})

export default apiProxyMiddleware;