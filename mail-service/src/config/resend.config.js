import { Resend } from "resend";
import essentialCreds from "../validators/creds.validator.js";

const resendMailer = new Resend(essentialCreds.RESEND_API_KEY);

export default resendMailer;