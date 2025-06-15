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

export const requestFollowUserProfile = async (req, res) => {
    try {
        const signedInUser = req.userId;

        if (!signedInUser) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Authorized Users Are Aollowed, Please SignIn Again!"
            })
        }

        const doesSignedInUserProfileExists = await profileModelHandlers.fetchProfileById(signedInUser);

        if (!doesSignedInUserProfileExists) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Requested User Profile Is Invalid Or Doesn't Exists!"
            })
        }

        const userProfileToFollow = req.params.userName;

        if (!userProfileToFollow) {
            return res.status(400).json({
                status: 400,
                success: false,
                messsage: "Error: User Name is a Mandatory Field!"
            })
        }

        const doesUserProfileExists = await profileModelHandlers.fetchProfile(userProfileToFollow);

        if (!doesUserProfileExists) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Requested User Profile To Follow is Invalid Or Dodesn't Exists!"
            })
        }

        if (doesUserProfileExists.userId === signedInUser) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: User Profiles Cannot Follow Themselves!"
            })
        }

        if (doesUserProfileExists.userIsDeactivated) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Requested User Profile To Follow Is Currently Deactivated!"
            })
        }

        await publishEvent("profile.follow", {
            signedInUser: doesSignedInUserProfileExists._id.toString(),
            userProfileToFollow: doesUserProfileExists._id.toString()
        })

        res.status(200).json({
            status: 200,
            succcess: true,
            message: "Success: " + (doesUserProfileExists.userRole === "Private User" ? "Follow Request Sent To User Profile!" : "User Profile Followed Successfully!")
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error!"+err);

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const requesteUnfollowUserProfile = async (req, res) => {
    try {
        const signedInUser = req.userId;

        if (!signedInUser) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Authorized Users Are Allowed, Please SignIn Again!"
            })
        }

        const doesSignedInUserProfileExists = await profileModelHandlers.fetchProfileById(signedInUser);

        if (!doesSignedInUserProfileExists) {
            return res.status(400).json({
                status: 400,
                succeess: false,
                message: "Error: Requested SignedIn User Profile Is Invalid Or Doesn't Exists!"
            })
        }

        const userProfileToUnFollow = req.params.userName;

        if (userProfileToUnFollow) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: User Name Is A Mandatory Field!"
            })
        }

        const doesUserProfileExists = await profileModelHandlers.fetchProfile(userProfileToUnFollow);

        if (!doesUserProfileExists) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Requested User Profile Is Invalid Or Doesn't Exists!"
            })
        }

        if (doesUserProfileExists.userId === userProfileToUnFollow) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: User Profle Unable to UnFollow Themselves!" 
            })
        }

        await publishEvent("profile.unfollow", {
            signedInUser: doesSignedInUserProfileExists._id.toString(),
            userProfileToUnFollow: doesUserProfileExists._id.toString()
        })

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: User Profile Unfollowed Successfully!"
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error!"+err);

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}