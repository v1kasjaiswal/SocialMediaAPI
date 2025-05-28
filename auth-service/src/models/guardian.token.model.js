
import guardianTokenSchema from "../schemas/guardian.token.schema.js";
import { authDB } from "./user.auth.model.js";

const guardianTokenCollection = authDB.model("guardiantoken", guardianTokenSchema);

export const saveGuardianTokenForVerification = async (userId, guardianToken, guardianExpiresAt) => await guardianTokenCollection.create({ 
    userId: userId,
    guardianToken: guardianToken,
    tokenExpiresAt: guardianExpiresAt
})

export const fetchRequestedGuardianToken = async (guardianToken) => await guardianTokenCollection.findOne({
    guardianToken: guardianToken
})

export const deleteGuardianToken = async (tokenId) => await guardianTokenCollection.findByIdAndDelete(tokenId)