import express from "express";
import endpointRateLimiter from "../middlewares/endpoint.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import fetchUserProfile from "../controllers/profile.controller.js";

const profileRouter = express.Router();

profileRouter.use(endpointRateLimiter);
profileRouter.use(authMiddleware);

profileRouter.get("/u/:userName", fetchUserProfile);

export default profileRouter;