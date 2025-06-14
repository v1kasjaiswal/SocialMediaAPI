import logger from "../utils/logger.util.js"
import * as socialGraphModelHandlers from "../models/social.graph.model.js";


export const socialGraphFollowController = async (req, res) => {
    try {
        const { userId } = req.query;

        if (!userId) {
            logger.error("Error: User Id is Mandatory Or Invalid User Id!");

            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: User Id is Mandatory Or Invalid User Id!"
            })
        }


    }
    catch (err) {
        logger.error("Error: Internal Server Error!");

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const socialGraphUnfollowController = async (req, res) => {
    try {

    }
    catch (err) {
        logger.error("Error: Internal Server Error!");

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const socialGraphFollowersController = async (req, res) => {
    try {
        const { userId } = req.query

        if (!userId) {
            logger.error("Error: UserId Is a Mandatory Field Or Invalid UserId!");

            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: UserId Is a Mandatory Field Or Invalid UserId!"
            })
        }

        const doesUserIdExists = await socialGraphModelHandlers.fetchUserId(userId);

        if (!doesUserIdExists) {
            return res.status(400).json({
                status: 500,
                success: false,
                message: "Error: Requested UserId Doesn't Exists Or Invalid UserId!"
            })
        }

        const { followers, followersCount } = await socialGraphModelHandlers.fetchFollowers(userId);

        if (isNaN(followersCount)) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Fetching Profile Followers!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: User Profile Followers Fetched!",
            profileFollowers: followers,
            followersCount: followersCount
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error!");

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const socialGraphFollowingsController = async (req, res) => {
    try {
        const { userId } = req.query

        if (!userId) {
            logger.error("Error: UserId Is a Mandatory Field Or Invalid UserId!");

            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: UserId Is a Mandatory Field Or Invalid UserId!"
            })
        }

        const doesUserIdExists = await socialGraphModelHandlers.fetchUserId(userId);

        if (!doesUserIdExists) {
            return res.status(400).json({
                status: 500,
                success: false,
                message: "Error: Requested UserId Doesn't Exists Or Invalid UserId!"
            })
        }

        const { followings, followingsCount } = await socialGraphModelHandlers.fetchFollowings(userId);

        if (isNaN(followingsCount)) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Fetching Profile Followings!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: User Profile Followings Fetched!",
            profileFollowings: followings,
            followingsCount: followingsCount
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error!");

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}