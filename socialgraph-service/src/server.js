import express from "express";
import helmet from "helmet";
import cors from "cors";
import essentialCreds from "./validators/creds.validator.js";
import logger from "./utils/logger.util.js";
import globalErrorHandler from "./middlewares/error.middleware.js";
import connectDB from "./database/db.js";
import socialGraphRouter from "./routes/social.graph.route.js";
import loggerMiddleware from "./middlewares/logger.middleware.js";
import connectRabbitMQ, { consumeEvent } from "./utils/amqp.util.js";
import * as socialGraphEventHandler from "./handlers/social.graph.handler.js";

await connectDB();

await connectRabbitMQ();

await consumeEvent("socialgraph.create", socialGraphEventHandler.createNewSocialgraphProfile);

await consumeEvent("profile.follow", socialGraphEventHandler.followSocialgraphProfile);
await consumeEvent("profile.unfollow", socialGraphEventHandler.unFollowSocialgraphProfile);

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());

app.use(loggerMiddleware);

app.use("/api/socialgraph", socialGraphRouter);

app.use((req, res) => {
    logger.error(`Error: Requested Page Not Found!`);

    res.status(404).json({
        status: 404,
        success: false,
        message: "Error: Requested Page Not Found!"
    })
})

app.use(globalErrorHandler);

app.listen(essentialCreds.PORT, () => {
    logger.info("Socialgraph Microservice Started Running!");
    
    console.log("Socialgraph Microservice Started Running!");
})

process.on("unhandledRejection", (reason, promise) => {
    logger.error(`Error: Promise: ${promise} | Reason: ${reason}`);
    
    console.log(`Error: Promise ${promise} | Reason: ${reason}`);
})