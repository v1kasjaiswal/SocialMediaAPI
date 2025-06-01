import { RateLimiterRedis } from "rate-limiter-flexible";
import Redis from "ioredis";
import logger from "../utils/logger.util.js";

const redisClient = new Redis({
  host: "redis",
  port: 6379
});

const rateLimiterOptions = new RateLimiterRedis({
  storeClient: redisClient,
  keyPrefix: "apilimiter",
  points: 100,
  duration: 1 * 60 * 1000,
  blockDuration: 1,
});

const apiRateLimiterMiddleware = (req, res, next) => {
  rateLimiterOptions
    .consume(req.ip)
    .then(() => next())
    .catch(() => {
      logger.error(`Error: Media Microservice - Too Many Requests`);

      return res.status(429).json({
        status: 429,
        success: false,
        message: "Error: Too Many Requests, Please Try Again Later!",
      });
    });
};

export default apiRateLimiterMiddleware;
