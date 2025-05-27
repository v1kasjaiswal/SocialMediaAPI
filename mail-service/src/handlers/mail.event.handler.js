import logger from "../utils/logger.util.js";
import sendMailUtil from "../utils/mail.util.js";
import * as mailTemplates from "../utils/template.util.js";
import essentialCreds from "../validators/creds.validator.js";

export const sendMailVerifyHandler = async (mailEvent) => {
    try {
        logger.info(`Initializing sendMail Handler`)

        const { userEmail: mailTo, userEmailVerifyToken } = mailEvent;

        logger.info(mailTo, userEmailVerifyToken);

        const html = await mailTemplates.getVerifyHtmlTemplate(userEmailVerifyToken);

        const isEmailSent = await sendMailUtil(mailTo, "One last step: Confirm your email address", html);
  
        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong While Sending Verification Mail"+JSON.stringify(isEmailSent.error));
                return;
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong While Sending Verification Mail");
                return;
            }
        }

        logger.info("Verification Email Sent Successfully!");
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const sendMailDeactivationHandler = async (mailEvent) => {
    try { 
        logger.info("Intializing sendMail Handler")

        const { userId, userName, userRealName, userEmail } = mailEvent;

        logger.info(userId, userName, userRealName, userEmail);

        const html = await mailTemplates.getDeactivationHtmlTemplate(userId, userName, userRealName)

        const isEmailSent = await sendMailUtil(userEmail, "Account Deactivation Confirmation", html)

        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong, While Sending Profile Deactivation Link"+JSON.stringify(isEmailSent.error));
                return;
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong, While Sending Deactivation Email")
                return;
            }
        }

        logger.info("Deactivation Link Sent to Email!")
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}