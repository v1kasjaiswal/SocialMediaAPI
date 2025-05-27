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
            event.userHasVerifiedBadge === false ? 0 : 1,
            event.userIsDeactivated === false ? 0 : 1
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