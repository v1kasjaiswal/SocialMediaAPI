import logger from "../utils/logger.util.js";
import sendMailUtil from "../utils/mail.util.js";
import getVerifyHtmlTemplate from "../utils/template.util.js";
import essentialCreds from "../validators/creds.validator.js";

const sendMailHandler = async (mailEvent) => {
    try {
        logger.info(`Initializing sendMail Handler`)

        const { userEmail: mailTo, userEmailVerifyToken } = mailEvent;

        logger.info(mailTo, userEmailVerifyToken);

        const html = await getVerifyHtmlTemplate(userEmailVerifyToken);

        const isEmailSent = await sendMailUtil(mailTo, "One last step: Confirm your email address", html);
  
        if (essentialCreds.NODE_ENV === "PRODUCTION") {
            if (isEmailSent.error) {
                logger.error("Error: Something Went Wrong While Sending Verification Mail"+JSON.stringify(isEmailSent.error));
                return false
            }
        }
        else {
            if (!isEmailSent.accepted.length) {
                logger.error("Error: Something Went Wrong While Sending Verification Mail");
                return false
            }
        }

        logger.info("Verification Email Sent Successfully!");

        return true
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export default sendMailHandler;