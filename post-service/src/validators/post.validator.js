import Joi from "joi";
import postSchema from "../schemas/post.schema.js";

const createPostSchema = Joi.object({
    postDescription: Joi.string().required().min(1).max(1000),
    postMedias: Joi.array().required().min(0).max(20).default([]),
    postPrivacy: Joi.string().required().valid(...postSchema.path("postPrivacy").enumValues).default(postSchema.path("postPrivacy").enumValues[0]),
    postHashTags: Joi.array().required().min(1).max(20)
})

const updatePostSchema = Joi.object({
    postDescription: Joi.string().required().min(1).max(1000),
    postPrivacy: Joi.string().required().valid(...postSchema.path("postPrivacy").enumValues).default(postSchema.path("postPrivacy").enumValues[0]),
    postHashTags: Joi.array().required().min(1).max(20)
})

let validatePostSchema = (postDescription, postMedias, postPrivacy, postHashTags) => createPostSchema.validate({
    postDescription: postDescription,
    postMedias: postMedias,
    postPrivacy: postPrivacy,
    postHashTags: postHashTags
})

export let  validateUpdatePostSchema = (postDescription, postPrivacy, postHashTags) => updatePostSchema.validate({
    postDescription: postDescription,
    postPrivacy: postPrivacy,
    postHashTags: postHashTags
})

export default validatePostSchema;