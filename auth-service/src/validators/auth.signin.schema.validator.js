import Joi from "joi";

const signInSchema = Joi.object({
    userEmail: Joi.string().required().email().lowercase(),
    userPassword: Joi.string().required()
})

let validateSignInSchema = (signInData) => signInSchema.validate({
    userEmail: signInData.userEmail,
    userPassword: signInData.userPassword
})

export default validateSignInSchema;