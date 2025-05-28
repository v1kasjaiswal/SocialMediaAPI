import userSchema from "../schemas/user.schema.js";
import mongoose from "mongoose";

export const authDB = mongoose.connection.useDb("AuthDB");

export const authCollection = authDB.model("user", userSchema);

export const fetchRequestedUser = async (userName, userEmail) => await authCollection.findOne({ $or: [{ userName: userName }, { userEmail: userEmail }] })

export const fetchUserById = async (userId) => await authCollection.findById(userId)

export const fetchAllUsers = async () => await authCollection.find()

export const updateIsEmailVerified = async (userId) => await authCollection.findOneAndUpdate({ _id: userId }, {
    userEmailIsVerified: true
}, { new: true })

export const updateIsDeactivated = async (userId, activate) => await authCollection.findByIdAndUpdate(userId, {
    userIsDeactivated: activate
}, { new: true })