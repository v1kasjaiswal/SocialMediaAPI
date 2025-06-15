import mongoose from "mongoose";
import socialGraphSchema from "../schemas/social.graph.schema.js";

const socialGraphDB = mongoose.connection.useDb("socialGraphDB");

const socialGraphCollection = socialGraphDB.model("socialGraph", socialGraphSchema);

export const fetchUserId = async (profileId) => await socialGraphCollection.findOne({ profileId: profileId });

export const createSocialgraphProfile = async (profileId) => await socialGraphCollection.create({ profileId: profileId, followers: [], followings: []})

export const addToProfileFollowings = async (signedInUser, userProfileToFollow) => await socialGraphCollection.findByIdAndUpdate(signedInUser, 
    { $addToSet: { followings: userProfileToFollow } },
    { new: true }
)

export const addToProfileFollowers = async (signedInUser, userProfileToFollow) => await socialGraphCollection.findByIdAndUpdate(userProfileToFollow, 
    { $addToSet: { followers: signedInUser } },
    { new: true }
)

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