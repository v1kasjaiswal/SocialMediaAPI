import fs from "fs/promises"
import path from "path"
import logger from "./logger.util.js";
import mjml2html from "mjml";

export const getVerifyHtmlTemplate = async (userEmailVerifyToken) => {
    try {

        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/mail.verify.template.mjml"), "utf-8");
        
        mailTemplate = mailTemplate.replace("{{userEmailVerificationLink}}", `http://localhost:3000/v1/auth/verify-mail?token=${userEmailVerifyToken}`)
        
        const { html, errors } = mjml2html(mailTemplate);
        
        if (errors.length) {
            logger.error("MJML Compilation Errors:", errors);
            return;
        }

        return html;
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const getDeactivationHtmlTemplate = async (userId, userName, userRealName) => {
    try {
        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/profile.deactivate.template.mjml"), "utf-8");

        mailTemplate = mailTemplate.replace("{{userRealName}}", userRealName);
        mailTemplate = mailTemplate.replace("{{userName}}", userName);
        mailTemplate = mailTemplate.replace("{{profileDeactivationLink}}", `http://localhost:3000/v1/auth/deactivate-account?userId=${userId}`)

        const { html, errors } = mjml2html(mailTemplate)

        if (errors.length) {
            logger.error("MJML Compilation Errors: ", errors)
            return;
        }

        return html
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}