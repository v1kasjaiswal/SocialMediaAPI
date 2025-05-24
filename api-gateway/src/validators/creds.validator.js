import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer().required(),
    AUTH_SERVICE_URL: Joi.string().required(),
    POST_SERVICE_URL: Joi.string().required(),
    MEDIA_SERVICE_URL: Joi.string().required(),
    SEARCH_SERVICE_URL: Joi.string().required(),
    PROFILE_SERVICE_URL: Joi.string().required(),
    JWT_SECRET: Joi.string().required()
})

let essentialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL,
    POST_SERVICE_URL: process.env.POST_SERVICE_URL,
    MEDIA_SERVICE_URL: process.env.MEDIA_SERVICE_URL,
    SEARCH_SERVICE_URL: process.env.SEARCH_SERVICE_URL,
    PROFILE_SERVICE_URL: process.env.PROFILE_SERVICE_URL,
    JWT_SECRET: process.env.JWT_SECRET
})

export default essentialCreds;