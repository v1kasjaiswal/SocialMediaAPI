import { Redis } from "ioredis";
import { rateLimit } from "express-rate-limit"
import { RedisStore } from "rate-limit-redis";
import logger from "../utils/logger.util.js";
import essentialCreds from "../validators/creds.validator.js";

const redisClient = new Redis(essentialCreds.REDIS_URI);

const apiEndpointLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    handler: (req, res) => {
        logger.warn("API Gateway Service - Too Many API Requests")
        
        res.status(429).json({
            status: 429,
            success: false,
            message: "API Gateway Requests Rate Limit Exceeded, Too Many API Requests"
        })
    },
    store: new RedisStore({
        sendCommand: (...args) => redisClient.call(...args)
    })
})

export default apiEndpointLimiter;