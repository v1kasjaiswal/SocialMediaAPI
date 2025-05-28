import express from "express";
import connectDB from "./database/db.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import helmet from "helmet";
import cors from "cors";
import authRouter from "./routes/auth.routes.js";
import essenstialCreds from "./validators/creds.validator.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import logger from "./utils/logger.util.js";
import redisRateLimiterMiddleware from "./middlewares/rate.limiter.middleware.js";
import connectRabbitMQ, { consumeEvent } from "./utils/amqp.util.js";
import handleAccountDeactivationRequest from "./handlers/auth.event.handler.js";

// import corsConfig from "./configs/cors.config.js";

//* Connecting Auth Microservice DB
await connectDB();
await connectRabbitMQ();

await consumeEvent("account.deactivate", handleAccountDeactivationRequest);

const app = express();

app.use(express.json()); //* JSON Body Parser
app.use(helmet()); //* Helmet for Security
app.use(cors()); //* Simple CORS Configuration
// app.use(corsConfig());   //* CORS Configuration

app.use(loggerMiddleware);
app.use(redisRateLimiterMiddleware);

//!!! Main Routes
app.use("/api/auth", authRouter);

app.use((req, res) => {
  logger.error("Error: Auth Microservice - Requested Page Not Found!")

  return res.status(404).json({
    status: 404,
    success: false,
    message: "Error: Requested Page Not Found!"
  })
})

//! Global Error Handler Middleware to catch All Errors
app.use(globalErrorHandler);

app.listen(essenstialCreds.PORT, () => {
  console.log("Auth Microservice Server Started Runnning!");
});

//* Handling Rejected Promises
process.on("unhandledRejection", (reason, promise) => {
  logger.error(`Unhandled Rejection: ${promise} | Reason: ${reason}`)
})