import essentialCreds from "../validators/creds.validator.js"
import mailTransporter from "../config/node.mailer.config.js"
import resendMailer from "../config/resend.config.js";

const sendMailUtil = async (mailTo, mailSubject, mailTemplate) => {
    const mailOptions = {
        from: `"Socialmedia App 👋" <onboarding@resend.dev>`,
        to: mailTo,
        subject: mailSubject,
        html: mailTemplate
    }

    let mailResult;

    if (essentialCreds.NODE_ENV === "PRODUCTION") {
        mailResult = await resendMailer.emails.send(mailOptions);
    }
    else {
        mailResult = await mailTransporter.sendMail(mailOptions);
    }

    return mailResult
}

export default sendMailUtil;