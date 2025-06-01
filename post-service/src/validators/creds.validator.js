import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer().required().default(3002),
    DATABASE_URI: Joi.string().required(),
    NODE_ENV: Joi.string().required().default("DEVELOPMENT")
})

let essentialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    DATABASE_URI: process.env.DATABASE_URI,
    NODE_ENV: process.env.NODE_ENV
})

export default essentialCreds;