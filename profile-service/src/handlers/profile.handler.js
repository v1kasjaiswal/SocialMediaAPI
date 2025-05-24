import { createProfile } from "../models/profile.model.js";
import logger from "../utils/logger.util.js"

const createNewProfile = async (event) => {
    try {
        logger.info(`Intialized Creation of New Profile`)

        const { userId, userName, userRole, userHasVerifiedBadge } = event;
        
        const newProfile = await createProfile(userId, userName, userRole, userHasVerifiedBadge);

        if (!newProfile) {
            logger.error(`Error: Something Went Wrong, While Create New Profile!`)
        }
 
        logger.info(`New Profile Created Successfully!`)
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong! ${err}`)
    }
}

export default createNewProfile