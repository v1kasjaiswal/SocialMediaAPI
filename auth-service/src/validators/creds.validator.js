import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer().required().default(3001),
    DATABASE_URI: Joi.string().required(),
    JWT_SECRET: Joi.string().required(),
    REDIS_URI: Joi.string().required()
})

let essenstialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    DATABASE_URI: process.env.DATABASE_URI,
    JWT_SECRET: process.env.JWT_SECRET,
    REDIS_URI: process.env.REDIS_URI
})

export default essenstialCreds;