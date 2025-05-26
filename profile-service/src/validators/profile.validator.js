import Joi from "joi";
import profileSchema from "../schema/profile.schema.js";

const profileSchemaValidator = Joi.object({
    userRealName: Joi.string().required().trim().min(2).max(50).default("New User"),
    userProfilePic: Joi.string().trim().uri().empty("").default("https://cdn-icons-png.flaticon.com/128/149/149071.png").empty(""),
    userRole: Joi.string().required().trim().valid(...profileSchema.path("userRole").enumValues).default("Private User"),
    userBio: Joi.string().max(150).trim().empty(""),
    userSite: Joi.string().uri().empty("").trim(),
    userBDay: Joi.date().iso().empty("").default(""),
    userGender: Joi.string().required().valid(...profileSchema.path("userGender").enumValues).default("Female")
}) 

let validateProfileSchema = (userRealName, userProfilePic, userRole, userBio, userSite, userBDay, userGender) => profileSchemaValidator.validate({
    userRealName: userRealName,
    userProfilePic: userProfilePic,
    userRole: userRole,
    userBio: userBio,
    userSite: userSite,
    userBDay: userBDay,
    userGender: userGender
})

export default validateProfileSchema;