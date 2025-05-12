import mediaSchema from "../schema/media.schema.js";
import mongoose from "mongoose";

const postDB = mongoose.connection.useDb("PostDB")

const mediaCollection = postDB.model("media", mediaSchema);

export const saveUploadedMedia = async (userId, mediaName, mediaPubId, mediaUrl, mediaType) => await mediaCollection.create({
    userId: userId,
    mediaName: mediaName,
    mediaPubId: mediaPubId,
    mediaUrl: mediaUrl,
    mediaType: mediaType  
})

export const fetchAllMedias = async () => await mediaCollection.find(); 

export const fetchMediasToBeDeleted = async (mediaIds) => await mediaCollection.find({ _id: { $in: mediaIds } });

export const deleteMediaById = async (mediaId) => await mediaCollection.findByIdAndDelete(mediaId);