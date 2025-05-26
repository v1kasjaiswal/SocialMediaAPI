import * as profileModelHandlers from "../models/profile.model.js";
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