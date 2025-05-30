import imageKit from "../config/imagekit.config.js"
import logger from "./logger.util.js";

export const uploadMediaToImageKit = async (mediaFile) => {
    try {
        const uploadedMediaResponse = await imageKit.upload({
            file: mediaFile.buffer,
            fileName: `${Date.now()}_${mediaFile.originalname}`,
            folder: "/medias",
            useUniqueFileName: true
        })

        return uploadedMediaResponse;
    }
    catch (err) {
        throw new Error("Error: Something Went Wrong, While Uploading Media."+err)
    }
};

export const deleteMediaFromImageKit = async (mediaFileId) => {
    try {
        const deletedMediaResponse = await imageKit.deleteFile(mediaFileId)

        logger.info("Success: Media Deleted Successfully From ImageKit");

        return deletedMediaResponse
    }
    catch (err) {
        throw new Error("Error: Something Went Wrong, While Deleting Media."+err)
    }
}