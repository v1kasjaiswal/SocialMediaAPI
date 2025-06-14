import mongoose from "mongoose";

const profileSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "user", unique: true, required: true },
    userName: { type: String, required: true, unique: true, lowercase: true, trim: true, minlength: 3, maxlength: 15 },
    userRealName: { type: String, required: true, minlength: 2, maxlength: 50, default: "New User" },
    userEmail: { type: String, required: true },
    userProfilePic: { type: String, required: true, default: "https://cdn-icons-png.flaticon.com/128/149/149071.png" },
    userRole: { type: String, required: true, enum: ["Private User", "Brand", "Creator"], default: "Private User" },
    userHasVerifiedBadge: { type: Boolean, default: false },
    userIsDeactivated: { type: Boolean, default: false },
    userBio: { type: String, maxlength: 150, default: "" },
    userSite: { type: String, default: "" },
    userBDay: { type: Date },
    userGender: { type: String, enum: ["Male", "Female", "Others"], default: "Female" }
}, { timestamps: true })

profileSchema.index({ userName: "text" })

export default profileSchema;