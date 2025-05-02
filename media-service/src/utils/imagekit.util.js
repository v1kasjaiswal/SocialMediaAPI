import imageKit from "../config/imagekit.config.js"

const uploadMediaToImageKit = async (mediaFile) => {
    try {
        const uploadedMediaResponse = await imageKit.upload({
            file: mediaFile.buffer,
            fileName: `${Date.now()}_${mediaFile.originalname}`,
            folder: "/posts",
            useUniqueFileName: true
        })

        return uploadedMediaResponse;
    }
    catch (err) {
        throw new Error("Error: Something Went Wrong, While Uploading Media."+err)
    }
};

export default uploadMediaToImageKit;