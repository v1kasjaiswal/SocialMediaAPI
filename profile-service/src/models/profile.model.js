import mongoose from "mongoose";
import profileSchema from "../schema/profile.schema.js";

const profileDB = mongoose.connection.useDb("ProfileDB")

const profileCollection = profileDB.model("profile", profileSchema);

export const createProfile = async (userId, userName, userRole, userHasVerifiedBadge) => await profileCollection.create({
    userId: userId,
    userName: userName,
    userRole: userRole,
    userHasVerifiedBadge: userHasVerifiedBadge
})

export const fetchProfile = async (userName) => await profileCollection.findOne({ userName: userName.toLowerCase() })