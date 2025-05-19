import logger from "../utils/logger.util.js";
import sendMailWithNodeMailer from "../utils/mail.util.js";
import getVerifyHtmlTemplate from "../utils/template.util.js";

const sendMailHandler = async (mailEvent) => {
    try {
        logger.info(`Initializing sendMail Handler`)

        const { userEmail: mailTo, userEmailVerifyToken } = mailEvent;

        logger.info(mailTo, userEmailVerifyToken);

        const html = await getVerifyHtmlTemplate(userEmailVerifyToken);

        const isEmailSent = await sendMailWithNodeMailer(mailTo, "One last step: Confirm your email address", html);

        if (!isEmailSent.accepted.length) {
            logger.error("Error: Something Went Wrong While Sending Verification Mail");
            return false
        }

        logger.info("Verification Email Sent Successfully!");

        return true
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export default sendMailHandler;