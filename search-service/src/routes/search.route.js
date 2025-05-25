import express from "express"
import endpointRateLimiter from "../middlewares/endpoint.middleware.js";
import authMiddleware from "../middlewares/auth.middleware.js";
import * as searchControllers from "../controllers/search.controller.js";


const searchRouter = express.Router();

searchRouter.use(endpointRateLimiter);
searchRouter.use(authMiddleware);

searchRouter.get("/posts", searchControllers.searchPosts)
searchRouter.get("/profiles", searchControllers.searchProfiles)

export default searchRouter;