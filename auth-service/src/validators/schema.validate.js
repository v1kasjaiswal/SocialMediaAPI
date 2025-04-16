import Joi from "joi";
import userSchema from "../schemas/user.schema.js";

const validateAuthSchema = async (authData) => {

    const authSchema = Joi.object({
        userName: Joi.string().trim().min(2).max(20).required().lowercase(),
        userEmail: Joi.string().trim().required().email().lowercase(),
        userPassword: Joi.string().min(8).required(),
        userRole: Joi.string().required().default("Private User").valid(...userSchema.path("userRole").enumValues),
        userEmailIsVerified: Joi.boolean().default(false),
        userHasVerifiedBadge: Joi.boolean().default(false),
        userIsDeleted: Joi.boolean().default(false)
    })

    return await authSchema.validateAsync(authData);
}

export default validateAuthSchema;