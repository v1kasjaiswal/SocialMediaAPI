import mongoose from "mongoose";

const searchSchema = new mongoose.Schema({
    userId: { type: String, required: true, index: true },
    postId: { type: String, required: true, unique: true },
    postDescription: { type: String, required: true },
    postHashTags: { type: [String], required: true },
    postPrivacy: { type: String, enum: ["Public", "Private"], default: "Public", required: true },
}, { timestamps: true })

searchSchema.index({ postDescription: "text", postHashTags: "text" })
searchSchema.index({ createdAt: -1 })

export default searchSchema;