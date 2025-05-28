import Joi from "joi";

const validateAuthSchema = (authData) => {

    const authSchema = Joi.object({
        userName: Joi.string().trim().min(2).max(20).required().lowercase(),
        userEmail: Joi.string().trim().required().email().lowercase(),
        userPassword: Joi.string().min(8).required(),
        userEmailIsVerified: Joi.boolean().default(false),
        userIsDeleted: Joi.boolean().default(false)
    })

    return authSchema.validate(authData);
}

export default validateAuthSchema;