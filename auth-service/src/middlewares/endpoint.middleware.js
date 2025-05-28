import { rateLimit } from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import Redis from "ioredis";
import logger from "../utils/logger.util.js";
import essenstialCreds from "../validators/creds.validator.js";

const redisClient = new Redis(essenstialCreds.REDIS_URI);

const apiEndpointLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    store: new RedisStore({
        sendCommand: (...args) => redisClient.call(...args)
    }),
    handler: (req, res) => {
        logger.warn("Auth Service - Too Many API Requests")
        res.status(429).json({
            status: 429,
            success: false,
            message: "Auth Service API Rate Limit Exceeded, Too Many API Requests"
        })
    }
});

export default apiEndpointLimiter;