import mongoose from "mongoose";

const emailTokenSchema = new mongoose.Schema({
    authuser: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true, unique: true },
    emailtoken: { type: String, required: true, unique: true },
    emailexpiresat: { type: Date, required: true },
}, { timestamps: true })

emailTokenSchema.index({ emailexpiresat: 1 }, { expireAfterSeconds: 0 })

export default emailTokenSchema;