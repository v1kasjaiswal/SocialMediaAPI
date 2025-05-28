import { Redis }  from "ioredis"
import { RateLimiterRedis } from "rate-limiter-flexible";
import essentialCreds from "../validators/creds.validator.js";
import logger from "../utils/logger.util.js";

const redisClient = new Redis(essentialCreds.REDIS_URL);

const rateLimiterRedis = new RateLimiterRedis({
    storeClient: redisClient,
    keyPrefix: "apilimiter",
    points: 100,
    duaration: 10,
    blockDuration: 1
})

const redisRateLimiterMiddleware = (req, res, next) => {
    rateLimiterRedis
        .consume(req.ip)
        .then(() => next())
        .catch(() => {
            logger.error(`Error: Too Many Requests, Please Try Again Later!`)

            res.status(429).json({
                status: 429,
                success: false,
                message: "Error: Too Many Requests, Please Try Again Later!"
            })
        })
}

export default redisRateLimiterMiddleware;