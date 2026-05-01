import logger from "../utils/logger.util.js";
import * as socialGraphModelHandlers from "../models/social.graph.model.js";

export const createNewSocialgraphProfile = async (event) => {
    try {
        const newSocialgraphProfile = await socialGraphModelHandlers.createSocialgraphProfile(event.profileId);

        if (!newSocialgraphProfile) {
            logger.error("Error: Something Went Wrong, While Creating New Socialgraph Profile!")

            return;
        }

        logger.info("Success: Created New Social Graph Profile!");
    }
    catch (err) {
        logger.error(`Error: Internal Server Error! ${err}`);
    }
}

export const followSocialgraphProfile = async (event) => {
    try {
        const { signedInUser, userProfileToFollow } = event;

        const doesUserIdExists = await socialGraphModelHandlers.fetchUserId(signedInUser);

        if (!doesUserIdExists) {
            logger.error("Error: Requested User Id Doesn't Exists!")

            return;
        }

        const doesProfileToFollowExists = await socialGraphModelHandlers.fetchUserId(userProfileToFollow);

        if (!doesProfileToFollowExists) {
            logger.error("Error: Requested User Profile To Follow Doesn't Exists!")

            return;
        }

        if (doesUserIdExists.followings.includes(userProfileToFollow) && doesProfileToFollowExists.followers.includes(signedInUser)) {
            logger.info("Success: SignedIn User Profile is Already Following The Requested Profile!")

            return;
        }

        const updatedProfileFollowings = await socialGraphModelHandlers.addToProfileFollowings(doesUserIdExists._id.toString(), userProfileToFollow);
        const updatedProfileFollowers = await socialGraphModelHandlers.addToProfileFollowers(signedInUser, doesProfileToFollowExists._id.toString());

        if (!updatedProfileFollowings || !updatedProfileFollowers) {
            logger.error("Error:  Something Went Wrong, While Updating Socialgraph!")

            return;
        }

        logger.info("Success: Updated Socialgraph Profile Successfully!");
    }
    catch (err) {
        logger.error(`Error: Internal Server Error! ${err}`);
    }
}

export const unFollowSocialgraphProfile = async (event) => {
    try {
        const { signedInUser, userProfileToUnFollow } = event;  
    }
    catch (err) {
        logger.error(`Error: Internal Server Error! ${err}`);
    }
}