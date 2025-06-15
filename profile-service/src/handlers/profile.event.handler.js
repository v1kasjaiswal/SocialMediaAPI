import * as profileModelHandlers from "../models/profile.model.js";
import { publishEvent } from "../utils/amqp.util.js";
import logger from "../utils/logger.util.js"
import redisClient from "../utils/redis.util.js";

export const createNewProfile = async (event) => {
    try {
        logger.info(`Intialized Creation of New Profile`)

        const { userId, userName, userEmail, userIsDeactivated } = event;
        
        const newProfile = await profileModelHandlers.createProfile(userId, userName, userEmail, userIsDeactivated);

        if (!newProfile) {
            logger.error(`Error: Something Went Wrong, While Create New Profile!`)
            return;
        }

        await publishEvent("socialgraph.create", {
            profileId: newProfile._id.toString()
        })

        await publishEvent("profile.search", {
            userId: newProfile.userId,
            userName: newProfile.userName,
            userRealName: newProfile.userRealName,
            userEmail: newProfile.userEmail,
            userProfilePic: newProfile.userProfilePic,
            userRole: newProfile.userRole,
            userIsDeactivated: newProfile.userIsDeactivated,
            userHasVerifiedBadge: newProfile.userHasVerifiedBadge
        })
 
        logger.info(`New Profile Created Successfully!`)
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong! ${err}`)
    }
}

export const deactivateProfile = async (event) => {
    try {
        logger.info(`Initialized User Account Deactivation`);

        const { userId } = event;

        logger.info(userId);

        const deactivatedAccount = await profileModelHandlers.updateIsDeactivateProfile(userId, true);

        if (!deactivatedAccount) {
            logger.error("Error: Something Went Wrong, While Deactivating User Account!")
            return;
        }

        await redisClient.sadd("deactivated:userIds", userId);

        await publishEvent("search.deactivate", {
            userId: deactivatedAccount.userId
        })

        logger.info("User Profile Deactivated Successfully!");
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong! ${err}`)
    }
}

export const reactivateProfile = async (event) => {
    try {
        logger.info(`Initialized User Account Reactivation`);

        const { userId } = event;

        const reactivatedAccount = await profileModelHandlers.updateIsDeactivateProfile(userId, false);

        if (!reactivatedAccount) {
            logger.error("Error: Something Went Wrong, While Reactivating User Account!");
            return;
        }

        await redisClient.srem("deactivated:userIds", userId);

        await publishEvent("search.reactivate", {
            userId: reactivatedAccount.userId
        })

        logger.info("User Profile Reactivated Again!");
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}