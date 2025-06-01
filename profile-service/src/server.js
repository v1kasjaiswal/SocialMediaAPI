import express from "express";
import cors from "cors";
import helmet from "helmet";
import essentialCreds from "./validators/creds.validator.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import logger from "./utils/logger.util.js";
import Redis from "ioredis";
import connectDB from "./database/db.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import apiRateLimiterMiddleware from "./middlewares/rate.limiter.middleware.js";
import profileRouter from "./routes/profile.route.js";
import connectRabbitMQ, { consumeEvent } from "./utils/amqp.util.js";
import * as profileEventHandlers from "./handlers/profile.event.handler.js";

await connectDB();
await connectRabbitMQ();

await consumeEvent("profile.create", profileEventHandlers.createNewProfile);
await consumeEvent("profile.deactivated", profileEventHandlers.deactivateProfile);
await consumeEvent("profile.reactivated", profileEventHandlers.reactivateProfile);

const app = express();

app.use(express.json())
app.use(helmet())
app.use(cors())

const redisClient = new Redis({
    host: "redis",
    port: 6379
});

app.use(loggerMiddleware);
app.use(apiRateLimiterMiddleware);

app.use("/api/profile", (req, res, next) => {
    req.redisClient = redisClient
    next()
}, profileRouter);

app.use((req, res) => {
    return res.status(404).json({
        status: 404,
        success: false,
        message: "Error: Requested Page Not Found!"
    })
})

app.use(globalErrorHandler);

app.listen(essentialCreds.PORT, () => {
    console.log(`Profile Microservice Started Running!`)

    logger.info(`Profile Microservice Started Running!`)
})

process.on("unhandledRejection", (reason, promise) => {
    console.log(`Error: Promise: ${promise} | Reason: ${reason}`);
    
    logger.info(`Error: Promise: ${promise} | Reason: ${reason}`);
})