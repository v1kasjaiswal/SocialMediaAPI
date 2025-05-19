import nodemailer from "nodemailer";
import essentialCreds from "../validators/creds.validator.js";

const mailTransporter = nodemailer.createTransport({
    service: "Gmail",
    auth: {
        user: essentialCreds.MAIL_USER,
        pass: essentialCreds.MAIL_PASS,
    }
})

export default mailTransporter;