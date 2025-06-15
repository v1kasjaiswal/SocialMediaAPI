import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import * as socialGraphController from "../controllers/social.graph.controller.js";

const socialGraphRouter = express.Router();

socialGraphRouter.use();
socialGraphRouter.use(authMiddleware);

socialGraphRouter.get("/followers", socialGraphController.socialGraphFollowersController);

socialGraphRouter.get("/followings", socialGraphController.socialGraphFollowingsController);

export default socialGraphRouter;