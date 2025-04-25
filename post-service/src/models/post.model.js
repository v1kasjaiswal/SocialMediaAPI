import postSchema from "../schemas/post.schema.js";
import { authDB } from "../../../auth-service/src/models/user.auth.model.js";

const postCollection = authDB.model("post", postSchema);

export const createNewPost = async (userId, postDescription, postMedia, postPrivacy, postHashTags) => await postCollection.create({
    userId: userId,
    postDescription: postDescription,
    postMedia: postMedia,
    postIsEdited: false,
    postPrivacy: postPrivacy,
    postHashTags: postHashTags
})

export const fetchAllPosts = async () => await postCollection.find();

export const fetchPostById = async (postId) => await postCollection.findById(postId);

export const deletePostById = async (postId) => await  postCollection.findByIdAndDelete(postId)