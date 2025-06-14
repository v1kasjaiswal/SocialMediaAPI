import mongoose from "mongoose";

const socialGraphSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true, unique: true },
    followers: [{ type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }],
    followings: [{ type: mongoose.Schema.Types.ObjectId, ref: "user", required: true }]  
}, { timestamps: true })

export default socialGraphSchema;