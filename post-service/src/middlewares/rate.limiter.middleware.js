import { Redis } from "ioredis";
import { RateLimiterRedis } from "rate-limiter-flexible"
import essenstialCreds from "../validators/creds.validator.js";
import logger from "../utils/logger.util.js";

const redisClient = new Redis(essenstialCreds.REDIS_URI);

const redisRateLimiter = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: "apilimiter",
    points: 100,
    duration: 10,
    blockDuration: 1
})

const apiRateLimiterMiddleware = (req, res, next) => {
    redisRateLimiter
        .consume(req.ip)
        .then(() => next())
        .catch(() => {
            logger.error("Error: Post Microservice - Too Many Requests")

            res.status(429).json({
                status: 429,
                success: false,
                message: "Error: Too Many Requests, Please Try Again!"
            })
        })
}

export default apiRateLimiterMiddleware;