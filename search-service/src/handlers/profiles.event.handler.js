import * as profilesSearchModelHandlers from "../models/profiles.search.model.js"
import logger from "../utils/logger.util.js";

export const handleProfileCreated = async (event) => {
    try {
        logger.info(event.userId)

        const savedProfileCreated = await profilesSearchModelHandlers.saveProfileCreated(
            event.userId,
            event.userName,
            event.userRealName,
            event.userEmail,
            event.userProfilePic,
            event.userRole,
            event.userIsDeactivated === false ? 0 : 1,
            event.userHasVerifiedBadge === false ? 0 : 1,
        );

        if (!savedProfileCreated) {
            logger.error("Error: Something Went Wrong, Unable to Save Profile");

            return;
        }

        logger.info(`Success: Saved Created Profile for Searching Purpose!`)
    }   
    catch (err) {
        logger.error(`Error: Something Went Wrong, While Handling Profile Created Event! ${err}`)
    }
}

export const handleProfileUpdated = async (event) => {
    try {
        logger.info("Initializing the Update of User Profile for Search!");
        
        const { userId, userRealName, userProfilePic, userRole } = event;

        logger.info(userId, userRealName, userProfilePic, userRole);

        const savedProfileUpdated = await profilesSearchModelHandlers.saveProfileUpdated(userId, userRealName, userProfilePic, userRole);

        if (!savedProfileUpdated) {
            logger.error("Error: Something Went Wrong, Unable to Save Profile Updates!");
            
            return;
        }

        logger.info("Success: Saved Updated Profile for Searching Purpose!");
    }
    catch (err) {
        logger.error("Error: Something Went Wrong, While Handling Profile Updated Event!"+err);
    }
}

export const handleProfileDeactivated = async (event) => {
    try {
        logger.info("Initliazing the Removal of User Profile from Search!")

        const profileIsDeactivated = await profilesSearchModelHandlers.updateProfileIsDeactivated(event.userId, true);

        if (!profileIsDeactivated) {
            logger.error("Error: Something Went Wrong, While Deactivating Profile!")
            return;
        }

        logger.info("Success: Deactivated User Profile Removed from Search!");
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, While Deactivating User Profile: ${err}`)
    }
}

export const handlerProfileReactivated = async (event) => {
    try {
        logger.info("Initializing The Addition of User Profile In Search!");

        const profileIsReactivated = await profilesSearchModelHandlers.updateProfileIsDeactivated(event.userId, false);

        if (!profileIsReactivated) {
            logger.error("Error: Something Went Wrong, While Reactivating Profile!");
            return;
        }

        logger.info("Success: Reactivated User Profile Added to Search!");
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, While Reactivating User Profile: ${err}`)
    }
}