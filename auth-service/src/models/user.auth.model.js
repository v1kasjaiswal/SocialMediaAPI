import userSchema from "../schemas/user.schema.js";
import mongoose from "mongoose";

export const authDB = mongoose.connection.useDb("AuthDB");

const authCollection = authDB.model("user", userSchema);

export const fetchRequestedUser = async (userName, userEmail) => await authCollection.findOne({ $or: [{ userName: userName }, { userEmail: userEmail }] })