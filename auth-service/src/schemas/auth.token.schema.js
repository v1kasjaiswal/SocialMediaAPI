import mongoose from "mongoose";

const refreshTokenSchema = new mongoose.Schema({
    authuser: { type: mongoose.Schema.Types.ObjectId, ref: "user", required: true},
    authtoken: { type: String, required: true, unique: true },
    authexpiresat: { type: Date, required: true, }
}, { timestamps: true })

//* It will Automatically Delete the Docucment as soon as the "authexpiresat" Date is reached
refreshTokenSchema.index({ authexpiresat: 1 }, { expireAfterSeconds: 0 })

export default refreshTokenSchema;      