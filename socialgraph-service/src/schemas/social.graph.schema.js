import mongoose from "mongoose";

const socialGraphSchema = new mongoose.Schema({
    profileId: { type: mongoose.Schema.Types.ObjectId, ref: "profile", required: true, unique: true },
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "profile", required: true }],
    followings: [{ type: mongoose.Schema.Types.ObjectId, ref: "profile", required: true }]  
}, { timestamps: true })

export default socialGraphSchema;