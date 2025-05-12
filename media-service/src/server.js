import express from "express";
import essentialCreds from "./validators/creds.validator.js";
import logger from "./utils/logger.util.js";
import helmet from "helmet";
import cors from "cors";
import globalErrorHandler from "./middlewares/error.middleware.js";
import connectDB from "./database/db.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import mediaRouter from "./routes/media.route.js";
import apiRateLimiterMiddleware from "./middlewares/rate.limiter.middleware.js";
import connectRabbitMQ from "./utils/amqp.util.js";
import { consumeEvent } from "./utils/amqp.util.js";
import deleteMediaHandler from "./handlers/event.handler.js";

await connectDB();
await connectRabbitMQ();

await consumeEvent("post.deleted", deleteMediaHandler);

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(loggerMiddleware);

app.use(apiRateLimiterMiddleware);

app.use("/api/media", mediaRouter);

app.use((req, res) => {
  logger.error(`Error: Media Microservice - Requested Page Not Found!`);

  return res.status(404).json({
    status: 404,
    success: false,
    message: "Error: Requested Page Not Found!",
  });
});

app.use(globalErrorHandler);

app.listen(essentialCreds.PORT, () => {
  logger.info("Media Microservice Server Started Running!");

  console.log("Media Microservice Server Started Running!");
});

process.on("unhandledRejection", (reason, promise) => {
  logger.error(
    `Unhandled Promise Rejectiom: Reason: ${reason} | Promise: ${promise}`
  );
});
