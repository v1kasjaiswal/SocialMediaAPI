import logger from "../utils/logger.util.js"
import * as searchModelHandlers from "../models/search.model.js"

export const handlePostCreated = async (event) => {
    try {
        const savedPostCreated = await searchModelHandlers.savePostCreated(
            event.userId,
            event.postId,
            event.postDescription,
            event.postHashTags,
            event.postPrivacy
        )

        if (!savedPostCreated) {
            logger.error(`Error: Something Went Wrong, Unable to Save Post!`)

            return
        }

        logger.info(`Success: Saved Created Post for Searching Purpose!`);
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, While Handling Post Created Event! ${err}`)
    }
}

export const handlePostDeleted = async (event) => {
    try {
        const cleanedPostDeleted = await searchModelHandlers.removePostDeleted(event.postId)

        if (!cleanedPostDeleted) {
            logger.error(`Error: Something Went Wrong, Unable to Cleanup Post!`);

            return
        }

        logger.info(`Success: Cleanedup Deleted Post!`);
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, Unable to Cleanup Post!`+err)
    }
}