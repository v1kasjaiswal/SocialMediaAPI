// register
// login
// requestPasswordReset
// resetPassword
// verifyEmail
// refreshToken
// logout
// changePassword
// resendVerificationEmail

import logger from "../utils/logger.util.js"
import validateAuthSchema from "../validators/schema.validate.js"
import * as authModelHandlers from "../models/user.auth.model.js"
import userSchema from "../schemas/user.schema.js"
// import * as emailTokenModelHandlers from "../models/email.token.model.js"
// import { generateJWTToken } from "../utils/jwt.util.js"

export const registerNewUser = async (req, res) => {
    logger.info("Started Registering New User")
    try {
        const { error } = await validateAuthSchema(req.body);

        if (error) {
            logger.warn("Error: Registration - Auth Service - Invalid Values", error.details[0].message)
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0].message || "Error: Something Went Wrong While Registration"
            })
        } 

        const { userName, userEmail, userPassword, userRole } = req.body

        const isUserAlreadyRegistered = await authModelHandlers.fetchRequestedUser(userName, userEmail);

        if (isUserAlreadyRegistered) {
            logger.warn("Error: Registration - Auth Service - User Already Exists");

            return res.status(409).json({
                status: 409,
                success: false,
                message: "Error: A User with this Email or Username Already Exists"
            })
        }

        if (!userSchema.path("userRole").enumValues.includes(userRole)) {
            return res.status(403).json({
                status: 403,
                success: false,
                message: "Error: Please Select a Valid User Role"
            })
        }

        const newUser = new userSchema({
            userName: userName,
            userEmail: userEmail,
            userPassword: userPassword,
            userRole: userRole,
            userEmailIsVerified: false,
            userHasVerifiedBadge: false,
            userIsDeleted: false
        })

        const registeredUser = await newUser.save()
        logger.info("New User Registered Successfully!")

        // const userEmailToken = generateJWTToken({ userId: registeredUser._id }, "10m")

        // const userEmailTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);

        // const savedEmailToken = await emailTokenModelHandlers.saveEmailTokenForVerification(registeredUser._id, userEmailToken, userEmailTokenExpiresAt)

        // if (!savedEmailToken) {
        //     logger.warn("Error: Registration - Auth Service - Verify Email Token Failed")
        //     return res.status(500).json({
        //         status: 500,
        //         success: false,
        //         message: "Error: Something went Wrong While Sending Email Verification Link"
        //     })
        // }



        res.status(201).json({
            status: 201,
            success: true,
            message: "New User Registered Successfully!"
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error")

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"
        })
    }
}

// const signInUser = async (req, res) => {
//     try {

//     }
//     catch (err) {
//         throw new Error
//     }
// }

// const signOutUser = async (req, res) => {
//     try {

//     }
//     catch (err) {
//         throw new Error
//     }
// }