import Joi from "joi";

const credsSchema = Joi.object({
    NODE_ENV: Joi.string().required().default("DEVELOPEMENT"),
    PORT: Joi.number().integer().default(3004).required(),
    RABBITMQ_URL: Joi.string().required(),
    REDIS_URI: Joi.string().required(),
    MAIL_USER: Joi.string().required().email(),
    MAIL_PASS: Joi.string().required(),
    RESEND_API_KEY: Joi.string().required()
})

const essentialCreds = await credsSchema.validateAsync({
    NODE_ENV: process.env.NODE_ENV,
    PORT: process.env.PORT,
    RABBITMQ_URL: process.env.RABBITMQ_URL,
    REDIS_URI: process.env.REDIS_URI,
    MAIL_USER: process.env.MAIL_USER,
    MAIL_PASS: process.env.MAIL_PASS,
    RESEND_API_KEY: process.env.RESEND_API_KEY
})

export default essentialCreds;