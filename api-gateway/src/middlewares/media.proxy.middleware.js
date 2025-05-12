import proxy from "express-http-proxy";
import essentialCreds from "../validators/creds.validator.js";
import proxyOptions from "../utils/proxy.options.util.js";
import logger from "../utils/logger.util.js";

const mediaServiceProxyMiddleware = proxy(essentialCreds.MEDIA_SERVICE_URL, {
    ...proxyOptions,
    proxyReqOptDecorator:  (proxyReqOpts, srcReq) => {
        proxyReqOpts.headers["x-user-id"] = srcReq.userInfo.userId
        
        //* If not passed content-type as multipart/form-data then also it will work, coz browsers/postman are smart enough to handle it.
        if (!srcReq.headers["content-type"] || !srcReq.headers["content-type"].startsWith("multipart/form-data")) {
            proxyReqOpts.headers["content-type"] = "application/json"
        }

        return proxyReqOpts
    },
    userResDecorator: (proxyRes, proxyResData, userData, userRes) => {
        logger.info(`Response Received from Media Microservice ${proxyRes.statusCode}`)

        return proxyResData
    },
    parseReqBody: false  //* Do Not Parse Uploading FIies
})

export default mediaServiceProxyMiddleware;