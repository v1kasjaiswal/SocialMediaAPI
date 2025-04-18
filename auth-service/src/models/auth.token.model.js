import { authDB } from "./user.auth.model.js";
import refreshTokenSchema from "../schemas/auth.token.schema.js";

const refreshTokenCollection = authDB.model("refreshtoken", refreshTokenSchema);

export const fetchRefreshToken = async (refreshToken) => await refreshTokenCollection.findOne({ 
    authtoken: refreshToken
})

export const deleteRefreshToken = async (refreshToken) => await refreshTokenCollection.findOneAndDelete({
    authtoken: refreshToken
})

export const saveRefreshToken = async (userId, refreshToken, expiresAt) => await refreshTokenCollection.create({
    authuser: userId,
    authtoken: refreshToken,
    authexpiresat: expiresAt
})