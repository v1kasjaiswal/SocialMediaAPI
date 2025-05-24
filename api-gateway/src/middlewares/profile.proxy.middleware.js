import proxy from "express-http-proxy";
import essentialCreds from "../validators/creds.validator.js";
import proxyOptions from "../utils/proxy.options.util.js";
import logger from "../utils/logger.util.js";

const profileServiceProxyMiddleware = proxy(essentialCreds.PROFILE_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator: (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["Content-Type"] = "application/json"
        proxyReqOpts.headers["x-user-id"] = srcReq.userInfo.userId

        return proxyReqOpts;
    },
    userResDecorator: (proxyRes, proxyResData, userData, userRes) => {
        logger.info(`Response Received from Profile Microservice ${proxyRes.statusCode}`)

        return proxyResData;
    }
})

export default profileServiceProxyMiddleware;