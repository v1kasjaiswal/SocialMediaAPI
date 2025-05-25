import mongoose from "mongoose";
import profileSchema from "../schema/profile.schema.js";

const profileDB = mongoose.connection.useDb("ProfileDB")

const profileCollection = profileDB.model("profile", profileSchema);

export const createProfile = async (userId, userName, userRole, userHasVerifiedBadge, userIsDeactivated) => await profileCollection.create({
    userId: userId,
    userName: userName,
    userRole: userRole,
    userHasVerifiedBadge: userHasVerifiedBadge,
    userIsDeactivated: userIsDeactivated
})

export const fetchProfile = async (userName) => await profileCollection.findOne({ userName: userName.toLowerCase() })