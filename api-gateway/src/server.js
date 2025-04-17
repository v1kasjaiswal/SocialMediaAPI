import express from "express";
import essentialCreds from "./validators/creds.validator.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import cors from "cors";
import helmet from "helmet";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import apiEndpointLimiter from "./middlewares/endpoint.middleware.js";
import apiProxyMiddleware from "./middlewares/api.proxy.middleware.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(loggerMiddleware);
app.use(apiEndpointLimiter);

app.use("/v1/auth", apiProxyMiddleware);


app.use(globalErrorHandler);

app.listen(await essentialCreds.PORT, () => {
  console.log("API Gateway Server Started Running!", essentialCreds.PORT);
});

process.on("unhandledRejection", (reason, promise) => {
  console.log(`Unhandledrejection - Promise: ${promise} | Reason: ${reason}`);
});

// API GATEWAY -> /v1/auth/register -> 3000
// AUTH SERVICE -> /api/auth/register -> 3001

// localhost:3000/v1/auth/register -> localhost:3001/api/auth/register