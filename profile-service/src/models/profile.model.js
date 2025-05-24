import mongoose from "mongoose";
import profileSchema from "../schema/profile.schema";

const profileDB = mongoose.connection.useDb("ProfileDB")

const profileCollection = profileDB.model("profile", profileSchema);