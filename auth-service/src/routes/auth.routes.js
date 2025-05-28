import express from "express";
import * as authControllers from "../controllers/auth.controller.js"
import apiEndpointLimiter from "../middlewares/endpoint.middleware.js";

const authRouter = express.Router();

authRouter.use(apiEndpointLimiter)

authRouter.post("/register", authControllers.registerNewUser);

authRouter.post("/signin", authControllers.signInUser);

authRouter.get("/refreshtoken", authControllers.authRefreshToken);

authRouter.get("/signout", authControllers.signOutUser);

authRouter.get("/all", authControllers.getAllUsers);

authRouter.get("/verify-mail", authControllers.verifyUserEmail)

authRouter.get("/resend-mail", authControllers.resendVerificationEmail);

authRouter.get("/deactivate-account", authControllers.deactivateAccount);

authRouter.get("/reactivate-account", authControllers.reactivateAccount);

authRouter.use((req, res) => {
    res.status(404).json({
        status: 404,
        success: false,
        message: "Error: 404 - Requested Endpoint Not Found!"
    });
});

export default authRouter;