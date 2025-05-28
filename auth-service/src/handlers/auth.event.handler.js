import logger from "../utils/logger.util.js";
import { fetchUserById } from "../models/user.auth.model.js";
import { publishEvent } from "../utils/amqp.util.js";
import { generateJWTToken } from "../utils/jwt.util.js";
import { saveGuardianTokenForVerification } from "../models/guardian.token.model.js";

const handleAccountDeactivationRequest = async (event) => {
    try {
        const { userId } = event;

        const accountToBeDeactivated = await fetchUserById(userId);

        if (!accountToBeDeactivated) {
            logger.error("Error: Requested User Account Not Found!");
            return;
        }

        if (accountToBeDeactivated.userIsDeactivated) {
            logger.error("Error: User Account is Already Deactivated!");
            return;
        }

        const accountDeactivationToken = generateJWTToken({ 
            userId: userId
         }, "10m")

         const saveDeactivationToken = await saveGuardianTokenForVerification(userId, accountDeactivationToken, new Date(Date.now() + 10 * 60 * 1000)) 

         if (!saveDeactivationToken) {
            logger.error("Error: Something Went Wrong, While Saving Deactivation Token!")
            return
         }

        publishEvent("mail.deactivate", {
            userId: accountToBeDeactivated._id.toString(),
            userName: accountToBeDeactivated.userName,
            userEmail: accountToBeDeactivated.userEmail,
            accountDeactivationToken: accountDeactivationToken
        })
    }
    catch (err) {
        logger.error("Error: Something Went Wrong, While Handling Account Deactivation Request!"+err);
    }
}

export default handleAccountDeactivationRequest;