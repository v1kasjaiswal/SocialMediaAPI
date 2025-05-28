import express from "express";
import cors from "cors";
import helmet from "helmet"
import essentialCreds from "./validators/creds.validator.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import logger from "./utils/logger.util.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import apiRateLimiterMiddleware from "./middlewares/rate.limiter.middleware.js";
import searchRouter from "./routes/search.route.js";
import connectRabbitMQ from "./utils/amqp.util.js";
import { consumeEvent } from "./utils/amqp.util.js";
import * as postSearchEventHandlers from "./handlers/posts.event.handler.js"
import * as profileSearchEvenHandlers from "./handlers/profiles.event.handler.js"
// import connectDB from "./database/db.js";

// await connectDB();

await connectRabbitMQ();
await consumeEvent("post.created", postSearchEventHandlers.handlePostCreated);
await consumeEvent("post.deleted", postSearchEventHandlers.handlePostDeleted);

await consumeEvent("profile.search", profileSearchEvenHandlers.handleProfileCreated);
await consumeEvent("profile.search.update", profileSearchEvenHandlers.handleProfileUpdated);

await consumeEvent("search.deactivate", profileSearchEvenHandlers.handleProfileDeactivated)
await consumeEvent("search.reactivate", profileSearchEvenHandlers.handlerProfileReactivated)

await consumeEvent("posts.deactivated", postSearchEventHandlers.handlePostsDeactivation)
await consumeEvent("posts.reactivated", postSearchEventHandlers.handlePostsReactivation);

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use(loggerMiddleware);
app.use(apiRateLimiterMiddleware);

app.use("/api/search", searchRouter);

app.use((req, res) => {
    res.status(404).json({
        status: 404,
        success: false,
        message: "Error: Requested Page Not Found!"
    })
})

app.use(globalErrorHandler);

app.listen(essentialCreds.PORT, () => {
    logger.info("Search Microservice Started Running!")

    console.log("Search Microservice Started Running!")
})

process.on("unhandledRejection", (reason, promise) => {
    logger.error(`Error: Promise: ${promise} | Reason: ${reason}`);

    console.log(`Error: Promise: ${promise} | Reason: ${reason}`);
})