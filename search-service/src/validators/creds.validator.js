import Joi from "joi";

const credsSchema = Joi.object({
    NODE_ENV: Joi.string().required().default("DEVELOPMENT"),
    PORT: Joi.number().integer().default(3005).required(),
    REDIS_URI: Joi.string().required(),
    DATABASE_URI: Joi.string().required(),
    RABBITMQ_URL: Joi.string().required(),
    TYPESENSE_API_KEY: Joi.string().required()
})

const essentialCreds = await credsSchema.validateAsync({
    NODE_ENV: process.env.NODE_ENV,
    PORT: process.env.PORT,
    REDIS_URI: process.env.REDIS_URI,
    DATABASE_URI: process.env.DATABASE_URI,
    RABBITMQ_URL: process.env.RABBITMQ_URL,
    TYPESENSE_API_KEY: process.env.TYPESENSE_API_KEY
})

export default essentialCreds;