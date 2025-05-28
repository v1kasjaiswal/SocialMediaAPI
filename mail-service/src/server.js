import express from "express";
import essentialCreds from "./validators/creds.validator.js";
import logger from "./utils/logger.util.js";
import cors from "cors";
import helmet from "helmet";
import globalErrorHandler from "./middlewares/error.middleware.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import redisRateLimiterMiddleware from "./middlewares/rate.limiter.middleware.js";
import connectRabbitMQ, { consumeEvent } from "./utils/amqp.util.js";
import * as sendMailHandler from "./handlers/mail.event.handler.js";

await connectRabbitMQ();

await consumeEvent("mail.verify", sendMailHandler.sendMailVerifyHandler)
await consumeEvent("mail.verified", sendMailHandler.sendMailVerifiedHandler);

await consumeEvent("mail.deactivate", sendMailHandler.sendMailDeactivationHandler);
await consumeEvent("mail.deactivated", sendMailHandler.sendMailDeactivatedHandler);

await consumeEvent("mail.reactivate", sendMailHandler.sendMailReactivationHandler)
await consumeEvent("mail.reactivated", sendMailHandler.sendMailReactivatedHandler);

const app = express()

app.use(cors());
app.use(helmet());

app.use(loggerMiddleware);
app.use(redisRateLimiterMiddleware);

app.use((req, res) => {
    res.status(404).json({
        status: 404,
        success: false,
        message: "Error: Requested Page Not Found!"
    })
})

app.use(globalErrorHandler);

app.listen(essentialCreds.PORT, () => {
    logger.info("Mail Microservice Server Started Running!")
})

process.on("unhandledRejection", (reason, promise) => {
    logger.error(`Reason: ${reason} | Promise: ${promise}`)
})