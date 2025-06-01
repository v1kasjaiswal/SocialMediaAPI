import Joi from "joi";

const credsSchema = Joi.object({
    NODE_ENV: Joi.string().required().default("DEVELOPMENT"),
    PORT: Joi.number().integer().default(3005).required(),
    DATABASE_URI: Joi.string().required(),
    TYPESENSE_API_KEY: Joi.string().required()
})

const essentialCreds = await credsSchema.validateAsync({
    NODE_ENV: process.env.NODE_ENV,
    PORT: process.env.PORT,
    DATABASE_URI: process.env.DATABASE_URI,
    TYPESENSE_API_KEY: process.env.TYPESENSE_API_KEY
})

export default essentialCreds;