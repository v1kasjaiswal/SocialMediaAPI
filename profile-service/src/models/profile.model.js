import mongoose from "mongoose";
import profileSchema from "../schemas/profile.schema.js";

const profileDB = mongoose.connection.useDb("ProfileDB")

const profileCollection = profileDB.model("profile", profileSchema);

export const createProfile = async (userId, userName, userEmail, userIsDeactivated) => await profileCollection.create({
    userId: userId,
    userName: userName,
    userEmail: userEmail,
    userIsDeactivated: userIsDeactivated
})

export const updateProfile = async (profileId, userRealName, userProfilePic, userRole, userBio, userSite, userBDay, userGender) => await profileCollection.findByIdAndUpdate(profileId, {
    userRealName: userRealName,
    userProfilePic: userProfilePic,
    userRole: userRole,
    userBio: userBio,
    userSite: userSite,
    userBDay: userBDay,
    userGender: userGender
}, { new: true })

export const fetchProfile = async (userName) => await profileCollection.findOne({ userName: userName.toLowerCase() });

export const fetchProfileById = async (userId) => await profileCollection.findOne({ userId: userId });

export const updateIsDeactivateProfile = async (userId, activate) => await profileCollection.findOneAndUpdate({ userId: userId }, {
    userIsDeactivated: activate
}, { new: true })