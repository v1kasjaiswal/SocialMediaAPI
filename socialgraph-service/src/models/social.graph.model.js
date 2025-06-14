import mongoose from "mongoose";
import socialGraphSchema from "../schemas/social.graph.schema.js";

const socialGraphDB = mongoose.connection.useDb("socialGraphDB");

const socialGraphCollection = socialGraphDB.model("socialGraph", socialGraphSchema);

export const fetchUserId = async (userId) => await socialGraphCollection.findById(userId);

export const fetchFollowers = async (userId) => {
    const followersDoc = await socialGraphCollection.findById(userId);

    return {
        followers: followersDoc.followers,
        followersCount: followersDoc.followers.length
    }
}

export const fetchFollowings = async (userId) => {
    const followingsDoc = await socialGraphCollection.findById(userId);

    return {
        followings: followingsDoc.followings,
        followingsCount: followingsDoc.followings.length
    }
}

