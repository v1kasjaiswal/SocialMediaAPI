import mongoose from "mongoose";
import argon2 from "argon2"

const userSchema = new mongoose.Schema({
    // userfname: { type: String, required: true, trim: true, minlength: 2, maxlength: 20 },
    // userlname: { type: String, trim: true, maxlength: 20 },
    // userprofilepic: { type: String, default: "https://cdn-icons-png.flaticon.com/128/3177/3177440.png" },
    userName: { type: String, unique: true, required: true, trim: true, lowercase: true, minlength: 3, maxlength: 15 },
    userEmail: { type: String, unique: true, required: true, trim: true, lowercase: true },
    userPassword: { type: String, required: true, minlength: 8 },
    userRole: { type: String, required: true, enum: ["Admin", "Private User", "Brand", "Creator"], default: "Private User" },
    userEmailIsVerified: { type: Boolean, default: false },
    userHasVerifiedBadge: { type: Boolean, default: false },
    userIsDeleted: { type: Boolean, default: false },
}, { timestamps: true })

userSchema.pre("save", async function (next) {
    try {
        if (this.isModified("userPassword")) {
            this.userPassword = await argon2.hash(this.userPassword, { 
                type: argon2.argon2id,
                memoryCost: 2 ** 16,   //* 64MB
                timeCost: 3, 
                parallelism: 2
            })
        }
        next()
    }
    catch (err) {
        next(err)  //* It passes Error to the next middleware 
    }
})

userSchema.methods.comparePassword = async function (userPassword) {
    try {
        return await argon2.verify(this.userPassword, userPassword)
    }
    catch (err) {
        throw new Error(`Error: ${err}`)
    }
}

//* Creating Index for username for search functionality
userSchema.index({ "userName": true })

export default userSchema;