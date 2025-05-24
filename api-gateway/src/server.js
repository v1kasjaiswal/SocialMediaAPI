import express from "express";
import essentialCreds from "./validators/creds.validator.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import cors from "cors";
import helmet from "helmet";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import apiEndpointLimiter from "./middlewares/endpoint.middleware.js";
import authServiceProxyMiddleware from "./middlewares/auth.proxy.middleware.js";
import postServiceProxyMiddleware from "./middlewares/post.proxy.middleware.js";
import authMiddleware from "./middlewares/auth.middleware.js";
import mediaServiceProxyMiddleware from "./middlewares/media.proxy.middleware.js";
import searchServiceProxyMiddleware from "./middlewares/search.proxy.middleware.js";
import profileServiceProxyMiddleware from "./middlewares/profile.proxy.middleware.js";

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());

app.use(loggerMiddleware);
app.use(apiEndpointLimiter);

app.use("/v1/auth", authServiceProxyMiddleware);
app.use("/v1/post", authMiddleware, postServiceProxyMiddleware);
app.use("/v1/media", authMiddleware, mediaServiceProxyMiddleware);
app.use("/v1/search", authMiddleware, searchServiceProxyMiddleware);
app.use("/v1/profile", authMiddleware, profileServiceProxyMiddleware);

app.use(globalErrorHandler);

app.listen(await essentialCreds.PORT, () => {
  console.log("API Gateway Server Started Running!", essentialCreds.PORT);
  console.log("API Gateway Server Started Running!", essentialCreds.AUTH_SERVICE_URL);
  console.log("API Gateway Server Started Running!", essentialCreds.POST_SERVICE_URL);
  console.log("API Gateway Server Started Running!", essentialCreds.MEDIA_SERVICE_URL);
  console.log("API Gateway Server Started Running!", essentialCreds.SEARCH_SERVICE_URL);
  console.log("API Gateway Server Started Running!", essentialCreds.PROFILE_SERVICE_URL);
});

process.on("unhandledRejection", (reason, promise) => {
  console.log(`Unhandledrejection - Promise: ${promise} | Reason: ${reason}`);
});