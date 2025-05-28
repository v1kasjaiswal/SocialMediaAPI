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

export const sendMailVerifiedHandler = async (mailEvent) => {
    try {
        logger.info("Initialzing verified Mail Handler")

        const { userId, userEmail } = mailEvent;
        
        logger.info(userEmail);

        const html = await mailTemplates.getVerifiedHtmlTemplate(userId, userEmail);

        const isEmailSent = await sendMailUtil(userEmail, "Email Verified Successfully", html);

        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong, While Sending Mail"+JSON.stringify(isEmailSent.error));
                return;
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong, While Sending Verified Email Notification Mail")
            }
        }

        logger.info("Email Sent Successfully!");
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const sendMailDeactivationHandler = async (mailEvent) => {
    try { 
        logger.info("Intializing sendMail Handler")

        const { userId, userName, userEmail, accountDeactivationToken } = mailEvent;

        logger.info(userId, userName, userEmail, accountDeactivationToken);

        const html = await mailTemplates.getDeactivationHtmlTemplate(userId, userName, accountDeactivationToken)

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

export const sendMailDeactivatedHandler = async (mailEvent) => {
    try {
        logger.info("Initializing sendMail Handler")

        const { userName, userEmail } = mailEvent;

        console.log(userName, userEmail);

        const html = await mailTemplates.getDeactivatedHtmlTemplate(userName);
        
        const isEmailSent = await sendMailUtil(userEmail, "Account Deactivated Successfully", html);

        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong, While Sending Profile Deactivated Mail"+JSON.stringify(isEmailSent.error));
                return;
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong, While Sending Profile Deactivated Mail")
                return;
            }
        }

        logger.info("Profile Deactivated Notification Sent via Email!")
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const sendMailReactivationHandler = async (mailEvent) => {
    try {
        logger.info("Initializing sendMail Handler")

        const { userName, userEmail, accountReactivationToken } = mailEvent;

        logger.info(userName, userEmail, accountReactivationToken);

        const html = await mailTemplates.getReactivationHtmlTemplate(userEmail, accountReactivationToken);

        const isEmailSent = await sendMailUtil(userEmail, "Account Reactivation Confirmation", html);

        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong, While Sending Profile Reactivation Mail"+JSON.stringify(isEmailSent.error));
                return;
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong, While Sending Profile Reactivation Mail")
                return;
            }
        }

        logger.info("Profile Deactivation Link Sent via Email!")
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const sendMailReactivatedHandler = async (mailEvent) => {
    try {
        logger.info("Initializing sendMail Handler")

        const { userName, userEmail } = mailEvent;

        logger.info(userName, userEmail);

        const html = await mailTemplates.getReactivatedHtmlTemplate(userName);

        const isEmailSent = await sendMailUtil(userEmail, "Account Reactivated Successfully", html);

        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong, While Sending Profile Reactivated Mail"+JSON.stringify(isEmailSent.error));
                return;
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong, While Sending Profile Reactivated Mail")
                return;
            }
        }

        logger.info("Profile Reactivated Notification Sent via Email!")
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}