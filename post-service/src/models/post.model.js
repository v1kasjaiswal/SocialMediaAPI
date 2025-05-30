import postSchema from "../schemas/post.schema.js";
import mongoose from "mongoose";

const postDB = mongoose.connection.useDb("PostDB");

const postCollection = postDB.model("post", postSchema);

export const createNewPost = async (userId, postDescription, postMedia, postPrivacy, postHashTags) => await postCollection.create({
    userId: userId,
    postDescription: postDescription,
    postMedia: postMedia,
    postIsEdited: false,
    postPrivacy: postPrivacy,
    postHashTags: postHashTags
})

export const fetchAllPosts = async (limit, skip, sort) => await postCollection.find({ userIsDeactivated: false }).limit(limit).skip(skip).sort(sort);

export const fetchPostById = async (postId) => await postCollection.findById(postId)

export const updatePostById = async (postId, postDescription, postPrivacy, postHashTags) => await postCollection.findByIdAndUpdate(postId, {
    postDescription: postDescription,
    postPrivacy: postPrivacy,
    postIsEdited: true,
    postHashTags: postHashTags
})

export const deletePostById = async (postId) => await  postCollection.findByIdAndDelete(postId)

export const fetchPostsCount = async () => await postCollection.countDocuments();

export const updatePostVisibility = async (userId, activate) => postCollection.updateMany({ userId: userId }, { userIsDeactivated: activate }); 