import express from "express";
import endpointRateLimiter from "../middlewares/endpoint.middleware";
import authMiddleware from "../middlewares/auth.middleware";
import fetchUserProfile from "../controllers/profile.controller";

const profileRouter = express.Router();

profileRouter.use(endpointRateLimiter);
profileRouter.use(authMiddleware);

profileRouter.get("/u/:userName", fetchUserProfile);

export default profileRouter;