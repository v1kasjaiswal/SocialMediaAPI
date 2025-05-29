import express from "express";
import authMiddleware from "../middlewares/auth.middleware.js";
import * as postController from "../controllers/post.controller.js"
import endpointRateLimiter from "../middlewares/endpoint.middleware.js";

const postRouter = express.Router();

postRouter.use(endpointRateLimiter);
postRouter.use(authMiddleware);

postRouter.post("/createpost", postController.createPost);

postRouter.get("/all", postController.getAllPosts)

postRouter.get("/id/:postId", postController.getPostById);

postRouter.patch("/id/:postId", postController.updatePostById);

postRouter.delete("/id/:postId", postController.deletePostById);

export default postRouter;