import mongoose from "mongoose";
import searchSchema from "../schemas/search.schema.js";

const searchDB = mongoose.connection.useDb("SearchDB");

const searchCollection = searchDB.model("search", searchSchema);

export const savePostCreated = async (userId, postId, postDescription, postHashTags, postPrivacy) => await searchCollection.create({
    userId: userId,
    postId: postId,
    postDescription: postDescription,
    postHashTags: postHashTags,
    postPrivacy: postPrivacy
});

export const fetchPosts = async (search) => await searchCollection.find({ $text: { 
        $search: search, 
        $caseSensitive: false 
    }},
    {
        score: { $meta: "textScore" }
    })
    .sort({ score: { $meta: "textScore" } })
    .limit(10)

export const removePostDeleted = async (postId) => await searchCollection.findOneAndDelete({ postId: postId });