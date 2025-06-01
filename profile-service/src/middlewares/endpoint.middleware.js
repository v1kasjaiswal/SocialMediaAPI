import { rateLimit } from "express-rate-limit";
import Redis from "ioredis";
import logger from "../utils/logger.util.js";

const redisClient = new Redis({
    host: "redis",
    port: 6379
});

const endpointRateLimiter = rateLimit({
    windowMs: 1 * 60 * 1000,
    limit: 100,
    standardHeaders: true,
    legacyHeaders: false,
    statusCode: 429,
    handler: (req, res) => {
        logger.error(`Error: Too Many Requests, Please Try Again!`)

        res.status(429).json({
            status: 429,
            success: false,
            message: "Error: Too Many Requests, Please Try Again Later!"
        })
    }
})

export default endpointRateLimiter;