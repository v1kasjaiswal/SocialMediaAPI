import essentialCreds from "../validators/creds.validator.js"
import mailTransporter from "../config/node.mailer.config.js"

const sendMailWithNodeMailer = async (mailTo, mailSubject, mailTemplate) => {
    const mailOptions = {
        from: `"Socialmedia App 👋" <${essentialCreds.MAIL_USER}>`,
        to: mailTo,
        subject: mailSubject,
        html: mailTemplate
    }

    const mailResult = await mailTransporter.sendMail(mailOptions)
    return mailResult
}

export default sendMailWithNodeMailer;