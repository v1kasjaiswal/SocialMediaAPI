import express from "express";
import endpointRateLimiter from "../middlewares/endpoint.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import * as profileController from "../controllers/profile.controller.js";

const profileRouter = express.Router();

profileRouter.use(endpointRateLimiter);
profileRouter.use(authMiddleware);

profileRouter.get("/u/:userName", profileController.fetchUserProfile);

profileRouter.patch("/u/:userName", profileController.updateUserProfile);

profileRouter.delete("/u/:userName", profileController.requestDeactivateUserProfile);

profileRouter.post("/u/:userName/follow", profileController.requestFollowUserProfile);

profileRouter.delete("/u/:userName/follow", profileController.requesteUnfollowUserProfile);

export default profileRouter;