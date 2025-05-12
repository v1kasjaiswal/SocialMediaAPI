import logger from "../utils/logger.util.js";
import * as mediaModelHandlers from "../models/media.model.js"
import { deleteMediaFromImageKit } from "../utils/imagekit.util.js"
 
const deleteMediaHandler = async (event) => {
    try {
        logger.info("Intialized Media Deleting Process")
        const { postId, mediaIds } = event;

        const mediasToBeDeleted = await mediaModelHandlers.fetchMediasToBeDeleted(mediaIds)

        for (const media of mediasToBeDeleted) {
            await deleteMediaFromImageKit(media.mediaPubId)

            logger.info(`Deleting Media ${media._id}`)

            await mediaModelHandlers.deleteMediaById(media._id);
            
            logger.info(`Media Deleted: ${media._id} from Post: ${postId}`)
        }

        logger.info("Completed Media Deleting Process")
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong ${err}`)
    }
}

export default deleteMediaHandler;