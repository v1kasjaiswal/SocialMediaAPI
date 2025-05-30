import multer from "multer";

const storage = multer.memoryStorage();

const checkFileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
        cb(null, true)
    }
    else {
        cb(new Error("Error: Only Images Are Allowed!"))
    }
}

const profilePicMulterMiddleware = multer({
    storage: storage,
    fileFilter: checkFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
}).single("file")

export default profilePicMulterMiddleware;