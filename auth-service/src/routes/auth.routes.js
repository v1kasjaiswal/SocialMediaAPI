import express from "express";
import * as authControllers from "../controllers/auth.controller.js"
import apiEndpointLimiter from "../middlewares/endpoint.middleware.js";

const authRouter = express.Router();

authRouter.post("/register", apiEndpointLimiter, authControllers.registerNewUser);

authRouter.use((req, res) => {
    res.status(404).json({
        status: 404,
        success: false,
        message: "Error: 404 - Requested Endpoint Not Found!"
    });
});

export default authRouter;