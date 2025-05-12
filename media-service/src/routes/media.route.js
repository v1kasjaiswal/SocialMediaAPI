import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import apiEndpointLimiter from "../middlewares/endpoint.middleware.js";
import * as mediaControllers from "../controllers/media.controller.js";
import multerMiddleware from "../middlewares/multer.middleware.js";

const mediaRouter = express.Router();

mediaRouter.use(apiEndpointLimiter);
mediaRouter.use(authMiddleware);

mediaRouter.post("/upload", multerMiddleware, mediaControllers.uploadMedia);

mediaRouter.get("/all", mediaControllers.getAllMedias);

export default mediaRouter;