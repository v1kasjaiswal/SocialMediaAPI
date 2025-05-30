import multer from "multer";

const storage = multer.memoryStorage();

const checkFileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
        cb(null, true)
    }
    else {
        cb(new Error("Error: Currrently, Only Image Media Types Are Allowed!"))
    }
}

const mediaMulterMiddleware = multer({
    storage: storage,
    fileFilter: checkFileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
}).array("files", 10)

export default mediaMulterMiddleware;