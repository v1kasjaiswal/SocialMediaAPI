import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer().required().default(3000),
    NODE_ENV: Joi.string().required().default("DEVEOPEMENT"),
    DATABASE_URI: Joi.string().required(),
    REDIS_URI: Joi.string().required(),
    IMAGEKIT_PUB_KEY: Joi.string().required(),
    IMAGEKIT_PRV_KEY: Joi.string().required(),
    IMAGEKIT_ENDPOINT: Joi.string().required(),
    RABBITMQ_URL: Joi.string().required()
})

const essentialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    NODE_ENV: process.env.NODE_ENV,
    DATABASE_URI: process.env.DATABASE_URI,
    REDIS_URI: process.env.REDIS_URI,
    IMAGEKIT_PUB_KEY: process.env.IMAGEKIT_PUB_KEY,
    IMAGEKIT_PRV_KEY: process.env.IMAGEKIT_PRV_KEY,
    IMAGEKIT_ENDPOINT: process.env.IMAGEKIT_ENDPOINT,
    RABBITMQ_URL: process.env.RABBITMQ_URL
})

export default essentialCreds;