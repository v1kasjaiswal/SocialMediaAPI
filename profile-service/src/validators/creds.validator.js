import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer().required().default(3006),
    NODE_ENV: Joi.string().required(),
    REDIS_URI: Joi.string().required(),
    DATABASE_URI: Joi.string().required(),
    RABBITMQ_URL: Joi.string().required()
})

const essentialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    REDIS_URI: process.env.REDIS_URI,
    DATABASE_URI: process.env.DATABASE_URI,
    RABBITMQ_URL: process.env.RABBITMQ_URL
})

export default essentialCreds;