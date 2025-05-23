import proxyOptions from "../utils/proxy.options.util.js";
import essentialCreds from "../validators/creds.validator.js";
import proxy from "express-http-proxy";
import logger from "../utils/logger.util.js";

const searchServiceProxyMiddleware = proxy(essentialCreds.SEARCH_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        proxyReqOpts.headers["x-user-id"] = srcReq.userInfo.userId  
        
        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userData, userRes) => {
        logger.info(`Response Received from Post Microservice ${proxyRes.statusCode}`)

        return proxyResData
    }
})

export default searchServiceProxyMiddleware;