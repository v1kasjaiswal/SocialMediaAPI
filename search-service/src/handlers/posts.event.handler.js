import logger from "../utils/logger.util.js";
import * as postsSearchModelHandlers from "../models/posts.search.model.js";

export const handlePostCreated = async (event) => {
  try {
    const savedPostCreated = await postsSearchModelHandlers.savePostCreated(
      event.userId,
      event.postId,
      event.postDescription,
      event.postHashTags,
      event.postPrivacy,
      event.userIsDeactivated
    );

    if (!savedPostCreated) {
      logger.error(`Error: Something Went Wrong, Unable to Save Post!`);

      return;
    }

    logger.info(`Success: Saved Created Post for Searching Purpose!`);
  } catch (err) {
    logger.error(
      `Error: Something Went Wrong, While Handling Post Created Event! ${err}`
    );
  }
};

export const handlePostDeleted = async (event) => {
  try {
    const cleanedPostDeleted = await postsSearchModelHandlers.removePostDeleted(
      event.postId
    );

    if (!cleanedPostDeleted) {
      logger.error(`Error: Something Went Wrong, Unable to Cleanup Post!`);

      return;
    }

    logger.info(`Success: Cleanedup Deleted Post!`);
  } catch (err) {
    logger.error(`Error: Something Went Wrong, Unable to Cleanup Post!` + err);
  }
};

export const handlePostsDeactivation = async (event) => {
  try {
    const deactivatedPosts = await postsSearchModelHandlers.updatePostActivation(event.userId, true);

    if (!deactivatedPosts) {
      logger.error("Error: Something Went Wrong, Unable to Deactivate Posts!")
      return;
    }
    
    logger.info("Success: User Profile Posts Deactivated SuccessfullY!");
  }
  catch (err) {
    logger.error("Error: Something Went Wrong, While Deactivating Posts For Search!" + err);
  }
}

export const handlePostsReactivation = async (event) => {
  try {
    const reactivatedPosts = await postsSearchModelHandlers.updatePostActivation(event.userId, false);

    if (!reactivatedPosts) {
      logger.error("Error: Something Went Wrong, Unable to Reactivate Posts!");
      return;
    }

    logger.info("Succss: User Profile posts Reactivated Successfully!");
  }
  catch (err) {
    logger.error("Error: Something Went Wrong, While Reactivating Posts For Search!" + err);
  }
}