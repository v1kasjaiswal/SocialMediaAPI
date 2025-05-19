import emailTokenSchema from "../schemas/email.token.schema.js";
import { authDB } from "./user.auth.model.js";

const emailTokenCollection = authDB.model("emailtoken", emailTokenSchema);

export const saveEmailTokenForVerification = async (userId, emailToken, emailExpiresAt) => await emailTokenCollection.create({ 
    authuser: userId,
    emailtoken: emailToken,
    emailexpiresat: emailExpiresAt
})

export const fetchRequestedVerificationToken = async (emailToken) => await emailTokenCollection.findOne({
    emailtoken: emailToken
})

export const deleteVerificationToken = async (tokenId) => await emailTokenCollection.findByIdAndDelete(tokenId)