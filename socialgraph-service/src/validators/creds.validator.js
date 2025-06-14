import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer().default(3007).required(),
    DATABASE_URI: Joi.string().required()
})

const essentialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    DATABASE_URI: process.env.DATABASE_URI
})

export default essentialCreds;