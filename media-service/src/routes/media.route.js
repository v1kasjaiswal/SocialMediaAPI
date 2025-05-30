import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import apiEndpointLimiter from "../middlewares/endpoint.middleware.js";
import * as mediaControllers from "../controllers/media.controller.js";
import mediaMulterMiddleware from "../middlewares/media.multer.middleware.js";
import profilePicMulterMiddleware from "../middlewares/profile.pic.multer.middleware.js";

const mediaRouter = express.Router();

mediaRouter.use(apiEndpointLimiter);
mediaRouter.use(authMiddleware);

mediaRouter.post("/upload", mediaMulterMiddleware, mediaControllers.uploadMedia);

mediaRouter.post("/profilepic", profilePicMulterMiddleware, mediaControllers.uploadProfilePic);

mediaRouter.get("/all", mediaControllers.getAllMedias);

export default mediaRouter;