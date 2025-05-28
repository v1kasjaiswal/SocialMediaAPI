import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    userIsDeactivated: { type: Boolean, default: false },
    postDescription: { type: String, required: true, maxlength: 1000 },
    postMedia: [{ type: mongoose.Schema.Types.ObjectId, ref: "media", required: true }],
    postIsEdited: { type: Boolean, default: false, required: true },
    postPrivacy: { type: String, enum: ["Public", "Private"], default: "Public", required: true },
    postHashTags: { type: [String], required: true },
    postLikes: [{ type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }]
}, { timestamps: true })

postSchema.index({ postDescription: "text" })

export default postSchema;