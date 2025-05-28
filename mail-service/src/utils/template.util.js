import fs from "fs/promises"
import path from "path"
import logger from "./logger.util.js";
import mjml2html from "mjml";
import { log } from "console";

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

export const getVerifiedHtmlTemplate = async (userId, userEmail) => {
    try {
        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/mail.verified.template.mjml"), "utf-8");

        mailTemplate = mailTemplate.replace("{{userEmail}}", userEmail);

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

export const getDeactivationHtmlTemplate = async (userId, userName, accountDeactivationToken) => {
    try {
        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/profile.deactivate.template.mjml"), "utf-8");

        mailTemplate = mailTemplate.replaceAll("{{userName}}", userName);
        mailTemplate = mailTemplate.replace("{{profileDeactivationLink}}", `http://localhost:3000/v1/auth/deactivate-account?token=${accountDeactivationToken}`)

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

export const getDeactivatedHtmlTemplate = async (userName) => {
    try {
        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/mail.deactivated.template.mjml"), "utf-8");

        mailTemplate = mailTemplate.replace("{{userName}}", userName);

        const { html, errors } = mjml2html(mailTemplate);

        if (errors.length) {
            logger.error("MJML Compilation Errors: ", errors);
            return;
        }

        return html;
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`)
    }
}

export const getReactivationHtmlTemplate = async (userName, accountReactivationToken) => {
    try {
        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/profile.reactivate.template.mjml"), "utf-8");

        mailTemplate = mailTemplate.replaceAll("{{userName}}", userName)
        mailTemplate = mailTemplate.replace("{{profileReactivationLink}}", `http://localhost:3000/v1/auth/reactivate-account?token=${accountReactivationToken}`)

        const  { html, errors } = mjml2html(mailTemplate)

        if (errors.length) {
            logger.error("MJML Compilation Errors: ", errors);
            return;
        }

        return html;
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`);
    }
}

export const getReactivatedHtmlTemplate = async (userName) => {
    try {
        let mailTemplate = await fs.readFile(path.join(import.meta.dirname, "../templates/mail.reactivated.template.mjml"), "utf-8");

        mailTemplate.replace("{{userName}}", userName)

        const { html, errors } = mjml2html(mailTemplate);

        if (errors.length) {
            logger.error("MJML Compilation Errors: "+erors);
            return;
        }
        
        return html
    }
    catch (err) {
        logger.error(`Error: Something Went Wrong, ${err}`);
    }
}