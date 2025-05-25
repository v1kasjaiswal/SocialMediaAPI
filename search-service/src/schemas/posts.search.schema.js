// import mongoose from "mongoose";

// const searchSchema = new mongoose.Schema({
//     userId: { type: String, required: true, index: true },
//     postId: { type: String, required: true, unique: true },
//     postDescription: { type: String, required: true },
//     postHashTags: { type: [String], required: true },
//     postPrivacy: { type: String, enum: ["Public", "Private"], default: "Public", required: true },
// }, { timestamps: true })

// searchSchema.index({ postDescription: "text", postHashTags: "text" })
// searchSchema.index({ createdAt: -1 })



const postSearchSchema = {
    name: "posts",
    fields: [
        { name: "userId", type: "string" },
        { name: "postId", type: "string" },
        { name: "postDescription", type: "string" },
        { name: "postHashTags", type: "string[]" },
        { name: "postPrivacy", type: "string", facet: true },
        { name: "userIsDeactivated", type: "int32", facet: true },
        { name: "createdAt", type: "int64" }
    ],
    default_sorting_field: "createdAt"  
}

export default postSearchSchema;