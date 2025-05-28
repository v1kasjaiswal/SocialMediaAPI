import mongoose from "mongoose";

const guardianTokenSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true },
    guardianToken: { type: String, required: true, unique: true },
    tokenExpiresAt: { type: Date, required: true },
}, { timestamps: true })

guardianTokenSchema.index({ tokenExpiresAt: 1 }, { expireAfterSeconds: 0 })

export default guardianTokenSchema;