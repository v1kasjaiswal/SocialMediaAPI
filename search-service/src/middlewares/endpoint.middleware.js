import { rateLimit } from "express-rate-limit";
import { Redis } from "ioredis";
import  { RedisStore } from "rate-limit-redis"
import essentialCreds from "../validators/creds.validator.js";
import logger from "../utils/logger.util.js";

const redisClient = new Redis(essentialCreds.REDIS_URI);

const endpointRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    statusCode: 429,
    handler: (req, res) => {
        logger.error(`Error: Too Many Requests, Please Try Again Later!`)

        res.status(429).json({
            status: 429,
            success: false,
            message: "Error: Too Many Requests, Please Try Again Later!"
        })
    },
    store: new RedisStore({
        sendCommand: (...args) => redisClient.call(...args)
    })
})

export default endpointRateLimiter;