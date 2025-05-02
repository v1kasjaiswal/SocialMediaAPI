import mongoose from "mongoose";

const mediaSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    mediaName: { type: String, required: true },
    mediaPubId: { type: String, required: true, unique: true },
    mediaUrl: { type: String, required: true },
    mediaType: { type: String, required: true, enum: [ "image", "video" ], default: "image" }
}, { timestamps: true } )

export default mediaSchema;