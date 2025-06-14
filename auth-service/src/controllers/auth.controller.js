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
import validateAuthSchema from "../validators/auth.register.schema.validator.js"
import * as authModelHandlers from "../models/user.auth.model.js"
import validateSignInSchema from "../validators/auth.signin.schema.validator.js"
import { generateJWTToken, generateRefreshToken } from "../utils/jwt.util.js"
import * as tokenModelHandlers from "../models/auth.token.model.js"
import * as guardianTokenModelHandlers from "../models/guardian.token.model.js"
import { publishEvent } from "../utils/amqp.util.js"

export const registerNewUser = async (req, res) => {
    logger.info("Started Registering New User")
    try {
        const { error } = validateAuthSchema(req.body);

        if (error) {
            logger.warn("Error: Registration - Auth Service - Invalid Values", error.details[0].message)
            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0].message.replace(/"/g, "") || "Error: Something Went Wrong While Registration"
            })
        }

        const { userName, userEmail, userPassword, userRole } = req.body;

        const isUserAlreadyRegistered = await authModelHandlers.fetchRequestedUser(userName, userEmail);

        if (isUserAlreadyRegistered) {
            logger.warn("Error: Registration - Auth Service - User Already Exists");

            return res.status(409).json({
                status: 409,
                success: false,
                message: "Error: A User with this Email or Username Already Exists"
            })
        }

        const newUser = new authModelHandlers.authCollection({
            userName: userName,
            userEmail: userEmail,
            userPassword: userPassword,
            userEmailIsVerified: false,
            userIsDeactivated: false
        })

        const registeredUser = await newUser.save()
        logger.info("New User Registered Successfully!")

        const userEmailToken = generateJWTToken({ userId: registeredUser._id }, "10m")

        const userEmailTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        const savedEmailToken = await guardianTokenModelHandlers.saveGuardianTokenForVerification(registeredUser._id, userEmailToken, userEmailTokenExpiresAt)

        if (!savedEmailToken) {
            logger.warn("Error: Registration - Auth Service - Verify Email Token Failed")
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something went Wrong While Sending Email Verification Link"
            })
        }

        await publishEvent("mail.verify", {
            userId: registeredUser._id,
            userEmail: registeredUser.userEmail,
            userEmailVerifyToken: userEmailToken
        })

        logger.info("Mail Verify Event Published")

        res.status(201).json({
            status: 201,
            success: true,
            message: "New User Registered Successfully and Email Verification Sent!"
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error", err)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"+err
        })
    }
}

export const signInUser = async (req, res) => {
    try {
        logger.info("Started SignIn Process")
        const { error } = validateSignInSchema(req.body);

        if (error) {
            logger.error("Error: SignIn - Auth Service - Invalid Values", error.details[0].message)

            return res.status(400).json({
                status: 400,
                success: false,
                message: error.details[0].message.replace(/"/g, "") || "Error: Something went Wrong Wrong During SignIn"
            })
        }

        const { userEmail, userPassword } = req.body;

        console.log(userEmail, userPassword)

        const doesUserExists = await authModelHandlers.fetchRequestedUser("", userEmail);

        if (!doesUserExists) {
            logger.warn("Error: SignIn - Auth Service - No User Found")

            return res.status(403).json({
                status: 403,
                success: false,
                message: "Error: No User with this Email Exists"
            })
        }

        const isPasswordValid = await doesUserExists.comparePassword(userPassword)

        if (!isPasswordValid) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Invalid Password Credentials"
            })
        }

        if (!doesUserExists.userEmailIsVerified) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: User Email Verification Pending!"
            })
        }

        if (doesUserExists.userIsDeactivated) {
            const accountReactivationToken = generateJWTToken({
                userId: doesUserExists._id.toString()
            }, "10m")

            const guardianToken = await guardianTokenModelHandlers.saveGuardianTokenForVerification(doesUserExists._id, accountReactivationToken, new Date(Date.now() + 10 * 60 * 1000));

            if (!guardianToken) {
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: "Error: Something Went Wrong, While Saving Token!"
                })
            }

            await publishEvent("mail.reactivate", {
                userName: doesUserExists.userName,
                userEmail: doesUserExists.userEmail,
                accountReactivationToken: accountReactivationToken
            })

            return res.status(200).json({
                status: 200,
                success: true,
                message: "Success: Profile Reactivation Link Sent To Your Email!"
            })
        }
        
        const { refreshToken, expiresAt } = generateRefreshToken()

        const accessToken = generateJWTToken({
            userId: doesUserExists.id,
            userName: doesUserExists.userName,
            userEmail: doesUserExists.userEmail,
        }, "15m");

        logger.info(doesUserExists.id,refreshToken, expiresAt)

        const isAuthTokenSaved = await tokenModelHandlers.saveRefreshToken(doesUserExists.id, refreshToken, expiresAt)

        if (!isAuthTokenSaved) {
            logger.warn("Something Went Wrong While Saving Refresh Token")

            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Something Went Wrong!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Login Succesful!",
            accessToken: accessToken,
            refreshToken: refreshToken,
            expiresAt: expiresAt
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error", err)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"+err
        })
    }
}

export const authRefreshToken = async (req, res) => {
    try {
        logger.info("Started Refresh Token Process")
        
        const { refreshToken } = req.refreshToken;
        
        if (!refreshToken) {
            logger.warn("Refresh Token Not Found!")

            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Refresh Token Not Found!"
            })
        }

        const storedAuthToken = await tokenModelHandlers.fetchRefreshToken(refreshToken);

        if (!storedAuthToken || storedAuthToken.authexpiresat < new Date()) {
            logger.warn("Expired or Invalid Refresh Token")

            return res.status(409).json({
                status: 409,
                success: false,
                message: "Expired or Invalid Refresh Token, Please Login Again!"
            })
        }

        const tokenUser = await authModelHandlers.fetchUserById(storedAuthToken.authuser);

        if (!tokenUser) {
            logger.warn("Requested User Not Found")

            return res.status(404).json({
                status: 404,
                success: false,
                message: "Error: Requested User Not Found!"
            })
        }
        
        const { reNewedRefreshToken, expiresAt } = generateRefreshToken()

        const rotateAccessToken = generateJWTToken({
            userId: tokenUser.id,
            userName: tokenUser.userName,
            userEmail: tokenUser.userEmail,
        }, "15m")


        const deletedRefreshToken = await tokenModelHandlers.deleteRefreshToken(refreshToken);

        if (!deletedRefreshToken){
            logger.warn("Unable to Delete Refresh Token")

            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Unable to Delete Refresh Token!"
            })
        }

        const isAuthTokenSaved = await tokenModelHandlers.saveRefreshToken(tokenUser.id, reNewedRefreshToken, expiresAt);

        if (!isAuthTokenSaved) {
            logger.warn("Something Went Wrong While Saving Refresh Token")

            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong While Saving Refresh Token"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "New Refresh and Access Tokens are Generated Successfully!",
            accessToken: rotateAccessToken,
            refreshToken: reNewedRefreshToken
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error", err)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"+err
        })
    }
}

export const signOutUser = async (req, res) => {
    try {
        logger.info("Started Sign Out Process")
        const userRefreshToken = req.userInfo.refreshToken

        const signedOutUser = await tokenModelHandlers.deleteRefreshToken(userRefreshToken)

        if (!signedOutUser) {
            logger.warn("User SignIn Token Already Expired, Please SignIn Again!")

            return res.status(400).json({
                status: 400,
                success: false,  
                message: "User SignIn Token Already Expired, Please SignIn Again!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "User Signed out Successfully!"
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error", err)
         
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"
        })
    }
}

export const getAllUsers = async (req, res) => {
    try {
        const users = await authModelHandlers.fetchAllUsers();

        if (users.length === 0) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: No Users Found!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Users Found",
            users: users
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error", err)
         
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"+err
        })
    }
}

export const verifyUserEmail = async (req, res) => {
    try {
        const token = req.query.token 
        
        if (!token) {
            return res.status(400).json({
                status: 500,
                success: false,
                message: "Error: Email Verification Not Found!"
            })
        }

        const doesTokenExists = await guardianTokenModelHandlers.fetchRequestedGuardianToken(token)

        if (!doesTokenExists) {
            return res.status(409).json({
                status: 409,
                success: false,
                message: "Error: Email Verification Token Expired Or Already Verified, Try Resending Verification Token!"
            })
        }

        const doesUserExists = await authModelHandlers.fetchUserById(doesTokenExists.userId)

        if (!doesUserExists) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: No User With This Email Exists"
            })
        }

        if (doesUserExists.userEmailIsVerified) {
            return res.status(200).json({
                status: 200,
                success: false,
                message: "Warn: User Email is Already Verified"
            })
        }

        const isVerificationUpdated = await authModelHandlers.updateIsEmailVerified(doesTokenExists.userId)

        if (!isVerificationUpdated) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Verifying Email"
            })
        }

        await publishEvent("mail.verified", {
            userId: isVerificationUpdated._id.toString(),
            userEmail: isVerificationUpdated.userEmail
        })

        await publishEvent("profile.create", {
            userId: doesUserExists._id,
            userName: doesUserExists.userName,
            userEmail: doesUserExists.userEmail,
            userIsDeactivated: doesUserExists.userIsDeactivated
        })

        await publishEvent("socialgraph.create", {
            userId: doesUserExists._id
        })

        await guardianTokenModelHandlers.deleteGuardianToken(doesTokenExists._id)

        res.status(200).json({
            status: 200,
            success: true, 
            message: "Success: User Email Verified Successfully!"
        })
    }
    catch (err) {
        logger.error("Error: Auth Service - Internal Server Error", err)
         
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"
        })
    }
}

export const resendVerificationEmail = async (req, res) => {
    try {
        const userEmail = req.query.email

        const isUserRegistered = await authModelHandlers.fetchRequestedUser("", userEmail)

        if (!isUserRegistered) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Requested User Email Not Registered!"
            })
        }

        if (isUserRegistered.userEmailIsVerified) {
            return res.status(409).json({
                status: 409,
                success: false,
                message: "Warn: User Email Is Already Verified"
            })
        }

        const userEmailToken = generateJWTToken({ userId: isUserRegistered._id }, "10m")

        const userEmailTokenExpiresAt = new Date(Date.now() + 10 * 60 * 1000);
        const savedEmailToken = await guardianTokenModelHandlers.saveGuardianTokenForVerification(isUserRegistered._id, userEmailToken, userEmailTokenExpiresAt)

        if (!savedEmailToken) {
            logger.warn("Error: Registration - Auth Service - Verify Email Token Failed")
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something went Wrong While Sending Email Verification Link"
            })
        }

        await publishEvent("mail.verify", {
            userId: isUserRegistered._id,
            userEmail: isUserRegistered.userEmail,
            userEmailVerifyToken: userEmailToken
        })

        logger.info("Mail Verify Event Published")

        res.status(200).json({
            status: 200,
            success: false,
            message: "Resent Email Token Verification!"
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const deactivateAccount = async (req, res) => {
    try {
        const token = req.query.token;

        if (!token) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Token Field is Mandatory!"
            })
        }

        const guardianToken = await guardianTokenModelHandlers.fetchRequestedGuardianToken(token);

        if (!guardianToken) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Invalid or Expired Deactivation Link!"
            })
        }

        const deactivatedAccount = await authModelHandlers.updateIsDeactivated(guardianToken.userId, true);

        if (!deactivatedAccount) { 
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Deactivating Account!"
            })
        }

        await guardianTokenModelHandlers.deleteGuardianToken(guardianToken._id);

        await publishEvent("profile.deactivated",  {
            userId: deactivatedAccount._id.toString()
        })

        await publishEvent("mail.deactivated", {
            userName: deactivatedAccount.userName,
            userEmail: deactivatedAccount.userEmail
        })

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: User Account Deactivated Successfully!"
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const reactivateAccount = async (req, res) => {
    try {
        const token = req.query.token;

        if (!token) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: UserId is Mandatory For Reactivating Account!"
            })
        }

        const accountToBeReactivated = await guardianTokenModelHandlers.fetchRequestedGuardianToken(token)

        if (!accountToBeReactivated) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Invalid or Expired Profile Reactivation Link!"
            })
        }

        const reactivatedAccount = await authModelHandlers.updateIsDeactivated(accountToBeReactivated.userId, false);

        if (!reactivatedAccount) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Account Activation!"
            })
        }

        await guardianTokenModelHandlers.deleteGuardianToken(accountToBeReactivated._id);

        await publishEvent("mail.reactivated", {
            userName: reactivatedAccount.userName,
            userEmail: reactivatedAccount.userEmail
        })

        await publishEvent("profile.reactivated", {
            userId: reactivatedAccount._id.toString()
        })

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: User Account Reactivated Succssfully!"
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error!"+err)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}