import * as mediaModelHandlers from "../models/media.model.js"
import * as profilePicMediaHandlers from "../models/profile.pic.model.js";
import * as imageKitHandlers from "../utils/imagekit.util.js"
import logger from "../utils/logger.util.js"

export const uploadMedia = async (req, res) => {
    try {
        logger.info("Started Media Controller")

        if (!req.files || req.files.length === 0) {
            logger.error("Error: No File Found to Upload")

            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: No Media File Found, Please Try Again!"
            })
        }

        const userId = req.userId;
        const uploadedMediaIds = []

        for (const file of req.files) {

            const { originalname } = file;
            
            logger.info(`originalName: ${originalname} | userId: ${userId}`)
            
            logger.info("Intialized Media Uploading Process")
            
            const uploadedMedia = await imageKitHandlers.uploadMediaToImageKit(file)
            
            if (!uploadedMedia) {
                return res.status(500).json({
                    status: 500,
                    success: false,
                    message: "Error: Something Went Wrong, While Uploading Media!"
                })
            } 

            const newUploadedMedia = await mediaModelHandlers.saveUploadedMedia(userId, uploadedMedia.name, uploadedMedia.fileId, uploadedMedia.url, uploadedMedia.fileType)
            
            if (!newUploadedMedia) continue;

            uploadedMediaIds.push(newUploadedMedia._id);
        }

        if (uploadedMediaIds.length === 0) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Uploading Media!"
            })
        }

        res.status(201).json({
            status: 201,
            success: true,
            message: "Success: New Media Uploaded Successfully!",
            data: uploadedMediaIds
        })
    }
    catch (err) {
        logger.error("Error: Media Microservice - Internal Server Error!")

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err.message
        })
    }
}

export const uploadProfilePic = async (req, res) => {
    try {
        logger.info("Initialized Profile Pic File Upload Controller!")

        if (!req.file) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: No Media File Found, Please Try Again!"
            })
        }

        const userId = req.userId;

        const { originalName } = req.file;

        logger.info(`UserId: ${userId} | originalName: ${originalName}`);

        logger.info("Initializing Media Upload Process!");

        const uploadedProfilePicMedia = await imageKitHandlers.uploadMediaToImageKit(req.file)

        if (!uploadedProfilePicMedia) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Uploading Media!"
            })
        }

        const savedUploadedProfilePicMedia = await profilePicMediaHandlers.saveUploadedProfilePicMedia(userId, uploadedProfilePicMedia.fileId, uploadedProfilePicMedia.url);

        if (!savedUploadedProfilePicMedia) {
            return res.status(500).json({
                status: 500,
                success: false,
                message: "Error: Something Went Wrong, While Saving Uploaded File!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Profile Pic Media Uploaded Successfully!",
            media: savedUploadedProfilePicMedia
        })
    }
    catch (err) {
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export const getAllMedias = async (req, res) => {
    try {
        const allMedias = await mediaModelHandlers.fetchAllMedias();

        if (allMedias.length === 0) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: There Are No Media Files to Display!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Media Files Found!",
            mediaFiles: allMedias
        })
    }
    catch (err) {
        logger.error("Error: Internal Server Error"+err)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}