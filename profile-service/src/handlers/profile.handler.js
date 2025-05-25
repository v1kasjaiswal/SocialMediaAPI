import { createProfile } from "../models/profile.model.js";
import { publishEvent } from "../utils/amqp.util.js";
import logger from "../utils/logger.util.js"

const createNewProfile = async (event) => {
    try {
        logger.info(`Intialized Creation of New Profile`)

        const { userId, userName, userRole, userHasVerifiedBadge, userIsDeactivated } = event;
        
        const newProfile = await createProfile(userId, userName, userRole, userHasVerifiedBadge, userIsDeactivated);

        if (!newProfile) {
            logger.error(`Error: Something Went Wrong, While Create New Profile!`)
        }

        await publishEvent("profile.search", {
            userId: newProfile.userId,
            userName: newProfile.userName,
            userRealName: newProfile.userRealName,
            userProfilePic: newProfile.userProfilePic,
            userIsDeactivated: newProfile.userIsDeactivated,
            userRole: newProfile.userRole,
            userHasVerifiedBadge: newProfile.userHasVerifiedBadge
        })
 
        logger.info(`New Profile Created Successfully!`)
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong! ${err}`)
    }
}

export default createNewProfile