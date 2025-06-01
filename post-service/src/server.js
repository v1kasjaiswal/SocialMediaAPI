import express from "express";
import essentialCreds from "./validators/creds.validator.js";
import logger from "./utils/logger.util.js";
import cors from "cors";
import helmet from "helmet";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import postRouter from "./routes/post.routes.js";
import apiRateLimiterMiddleware from "./middlewares/rate.limiter.middleware.js";
import connectDB from "./database/db.js";
import Redis from "ioredis";
import connectRabbitMQ, { consumeEvent } from "./utils/amqp.util.js";
import * as postHandlers from "./handlers/post.event.handler.js"

await connectDB();
await connectRabbitMQ();

await consumeEvent("profile.deactivated", postHandlers.handleProfilePostDeactivated);
await consumeEvent("profile.reactivated", postHandlers.handlerProfilePostReactivated);

const app = express();

app.use(express.json())
app.use(cors())
app.use(helmet())

const redisClient = new Redis({
    host: "redis",
    port: 6379
})

app.use(loggerMiddleware);
app.use(apiRateLimiterMiddleware);

app.use("/api/post/", (req, res, next) => {
    req.redisClient = redisClient
    next();
},
postRouter)

app.use((req, res) => {
    return res.status(404).json({
        status: 404,
        success: false,
        message: "Error: Requested Page Not Found!"
    })
})

app.use(globalErrorHandler);

app.listen(essentialCreds.PORT, () => {
    logger.info("Post Microservice Server Started Running!")

    console.log("Post Microservice Server Started Running!")
})

process.on("unhandledRejection", (reason, promise) => {
    logger.error(`Unhandled Promise Rejection - Reason: ${reason} | Promise: ${promise}`)

    console.log(`Unhandled Promise Rejection - Reason: ${reason} | Promise: ${promise}`)
})