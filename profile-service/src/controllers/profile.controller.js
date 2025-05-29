import * as profileModelHandlers from "../models/profile.model.js";
import { publishEvent } from "../utils/amqp.util.js";
import logger from "../utils/logger.util.js";
import validateProfileSchema from "../validators/profile.validator.js";

export const fetchUserProfile = async (req, res) => {
    try {
        const userName = req.params.userName;

        if (!userName) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Please Enter a Valid Username!"
            })
        }

        const userProfile = await profileModelHandlers.fetchProfile(userName);

        if (!userProfile) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Invalid Username, Please Enter a Valid Username"
            })
        }

        if (userProfile.userIsDeactivated) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Requested User Account is Deactivated!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Requested User Profile Found!",
            userProfile: userProfile
        })
    }
    catch (err) {
        logger.error(`Error: Internal Server Error! ${err}`)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const updateUserProfile = async (req, res) => {
    try {
        const userName = req.params.userName

        if (!userName) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Username is a Mandatory Field!"
            })
        }

        const userProfile = await profileModelHandlers.fetchProfile(userName)

        if (!userProfile) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Invalid Username, Requested User Profile Not Found!"
            })
        }

        if (userProfile.userIsDeactivated) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: User profile Is Deactivated!"
            })
        }

        if (userProfile.userId.toString() !== req.userId) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Only Owner Of The Account is Authorised to Update Profile!"
            })
        }
       
        if (!req.body) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: All Fields are Mandatory!"
            })
        }

        const { userRealName, userProfilePic, userRole, userBio, userSite, userBDay, userGender } = req.body

        const { value: validatedData, error } = validateProfileSchema(
            userRealName,
            userProfilePic,
            userRole,
            userBio,
            userSite, 
            userBDay,
            userGender
        )

        if (error) {
            logger.error("Error: Something Went Wrong, While Updating User Profile"+error.details[0].message)

            return res.status(300).json({
                status: 300,
                success: false,
                message: error.details[0].message.replace(/"/g, "") || "Error: Something Went Wrong!, While Updating User Profile"
            })
        }

        logger.info("userProfilePic"+userProfilePic)
    
        const updatedUserProfile = await profileModelHandlers.updateProfile(userProfile._id, validatedData.userRealName, validatedData.userProfilePic, validatedData.userRole, validatedData.userBio, validatedData.userSite, validatedData.userBDay, validatedData.userGender);

        if (!updatedUserProfile) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong!, While Updating User Profile!"
            })
        }

        await publishEvent("profile.search.update", {
            userId: updatedUserProfile.userId,
            userRealName: updatedUserProfile.userRealName,
            userProfilePic: updatedUserProfile.userProfilePic,
            userRole: updatedUserProfile.userRole,
        })

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Profile Updated Successfully!",
            data: updatedUserProfile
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

export const requestDeactivateUserProfile = async (req, res) => {
    try {
        const userName = req.params.userName;

        if (!userName) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Username Field is Mandatory!"
            })
        }

        const userProfile = await profileModelHandlers.fetchProfile(userName);

        if (!userProfile) {
            return res.status(400).json({
                status: 400,
                succes: false,
                message: "Error: Invalid Username, Requested User Profile Not Found!"
            })
        }

        if (userProfile.userId.toString() !== req.userId) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Only The Owner Of The Account Have Permission To Deactivate It!"
            })
        }

        if (userProfile.userIsDeactivated) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: User Profile is Already Deactivated!"
            })
        }

        await publishEvent("account.deactivate", { 
            userId: userProfile.userId
         })

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Deactivation Link Sent to Your Email Successfully!"
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error!"+err)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error"+err
        })
    }
}