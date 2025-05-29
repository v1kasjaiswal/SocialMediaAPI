import logger from "../utils/logger.util.js"
import * as postModelHandlers from "../models/post.model.js"
import { publishEvent } from "../utils/amqp.util.js";

export const handleProfilePostDeactivated = async (event) => {
    try {
        logger.info("Initliazing Profile's Post Deactivation!")

        logger.info(event.userId);

        const deactivatedPosts = await postModelHandlers.updatePostVisibility(event.userId, true);

        if (!deactivatedPosts) {
            logger.error("Error: Something Went Wrong, While Hiding Deactivated Profile's Post!")
            return;
        }

        logger.info("Profiles Post Deactivated Successfully!");
    }
    catch (err) {
        logger.error("Error: Something Went Wrong"+err)
    }
}

export const handlerProfilePostReactivated = async (event) => {
    try {
        logger.info("Initializing Profile's Post Reactivation!")

        const reactivatedPosts = await postModelHandlers.updatePostVisibility(event.userId, false);

        if (!reactivatedPosts) {
            logger.error("Error: Something Went Wrong, While Adding Activated Profile's Post!")
            return;
        }

        logger.info("Profile's Post Reactivated Successfully!");
    }
    catch (err) {
        logger.error("Error: Something Went Wrong"+err)
    }
}