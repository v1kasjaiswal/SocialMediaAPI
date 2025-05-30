import mongoose from "mongoose";

const profilePicSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    mediaPubId: { type: String, required: true, unique: true },
    mediaUrl: { type: String, required: true },
    mediaType: { type: String, default: "image" }
}, { timestamps: true })

export default profilePicSchema;