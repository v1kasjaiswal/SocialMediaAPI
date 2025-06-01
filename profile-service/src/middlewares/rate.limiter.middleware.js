import { RateLimiterRedis } from "rate-limiter-flexible";
import Redis from "ioredis";
import logger from "../utils/logger.util.js";

const redisClient = new Redis({
    host: "redis",
    port: 6379
});

const redisRateLimiter = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: "apilimiter",
    points: 100,
    duraion: 10,
    blockDuration: 1
})

const apiRateLimiterMiddleware = (req, res, next) => {
    redisRateLimiter
        .consume(req.ip)
        .then(() => next())
        .catch((err) => {
            logger.error(`Error: Too Many Requests, Pleasse Try Again Later!`)

            res.status(429).json({
                status: 429,
                success: false,
                message: "Error: Too Many Requests, Please Try Again Later!"
            })
        })
}

export default apiRateLimiterMiddleware;