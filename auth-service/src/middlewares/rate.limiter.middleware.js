import { Redis } from "ioredis";
import { RateLimiterRedis } from "rate-limiter-flexible";
import logger from "../utils/logger.util.js";
import essenstialCreds from "../validators/creds.validator.js";

const redisClient = new Redis(essenstialCreds.REDIS_URI );

const rateLimiterRedis = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: "apilimiter", 
    points: 100,  //* Number of Requests
    duration: 10,  //* Duration in Seconds
    blockDuration: 1  //* Block or Not
})

const redisRateLimiterMiddleware = (req, res, next) => {
    rateLimiterRedis
        .consume(req.ip)
        .then(() => next())   //* Calling the next() Middleware
        .catch(() => {
            logger.warn(`Too Many Requests: Redis API Rate Limit Exceeded`)

            //!!! Too Many Request Statuscode 429
            res.status(429).json({
                status: 429,
                success: false,
                message: "API Rate Limit Exceeded, Too Many Requests"
            })
        })
}

export default redisRateLimiterMiddleware;