import mediaSchema from "../schema/media.schema.js";
import mongoose from "mongoose";

const mediaDB = mongoose.connection.useDb("mediaDB")

const mediaCollection = mediaDB.model("media", mediaSchema)

export const fetchALlPosts = async () => await mediaCollection.find();

export const saveUploadedMedia = async (userId, mediaName, mediaPubId, mediaUrl, mediaType) => await mediaCollection.create({
    userId: userId,
    mediaName: mediaName,
    mediaPubId: mediaPubId,
    mediaUrl: mediaUrl,
    mediaType: mediaType  
})