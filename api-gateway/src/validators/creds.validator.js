import Joi from "joi";

const credsSchema = Joi.object({
    PORT: Joi.number().integer(),
    AUTH_SERVICE_URL: Joi.string()
})

let essentialCreds = await credsSchema.validateAsync({
    PORT: process.env.PORT,
    AUTH_SERVICE_URL: process.env.AUTH_SERVICE_URL
})

export default essentialCreds;