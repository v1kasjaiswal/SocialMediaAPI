import logger from "../utils/logger.util.js"
import proxy from "express-http-proxy"
import essentialCreds from "../validators/creds.validator.js";
import proxyOptioons from "../utils/proxy.options.util.js";

const authServiceProxyMiddleware = proxy( essentialCreds.AUTH_SERVICE_URL, {
    ...proxyOptioons,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userData, userRes) => {
        logger.info(`Response Received From Auth Microservice ${proxyRes.statusCode}`)

        return proxyResData
    }
})

export default authServiceProxyMiddleware;