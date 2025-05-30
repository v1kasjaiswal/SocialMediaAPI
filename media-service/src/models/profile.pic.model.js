import mongoose from "mongoose";
import profilePicSchema from "../schema/profile.pic.schema.js";

const PostDB = mongoose.connection.useDb("PostDB");

const profilePicCollection = PostDB.model("profilepic", profilePicSchema);

export const saveUploadedProfilePicMedia = async (userId, mediaPubId, mediaUrl) => await profilePicCollection.create({
    userId: userId,
    mediaPubId: mediaPubId,
    mediaUrl: mediaUrl
})

export const deleteUploadedProfilePicMedai = async (mediaId) => await profilePicCollection.findByIdAndDelete(mediaId);