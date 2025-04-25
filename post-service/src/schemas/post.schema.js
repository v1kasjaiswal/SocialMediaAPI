import mongoose from "mongoose";

const postSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    postDescription: { type: String, required: true, maxlength: 1000 },
    postMedia: [ {
        mediaId: { type: String, required: true, unique: true },
        mediaUrl: { type: String, required: true },
        mediaType: { type: String, enum: ["image", "video"], required: true },   
    } ],
    postIsEdited: { type: Boolean, default: false },
    postPrivacy: { type: String, enum: ["Public", "Private"], default: "Public", required: true },
    postHashTags: { type: [String] },
    postLikes: [ { type: mongoose.Schema.Types.ObjectId, ref: "user" } ]
}, { timestamps: true })

postSchema.index({ postDescription: "text" })

export default postSchema;