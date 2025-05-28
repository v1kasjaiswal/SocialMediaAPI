// import mongoose from "mongoose";
// import searchSchema from "../schemas/search.schema.js";

// const searchDB = mongoose.connection.useDb("SearchDB");

// const searchCollection = searchDB.model("search", searchSchema);

// export const savePostCreated = async (userId, postId, postDescription, postHashTags, postPrivacy) => await searchCollection.create({
//     userId: userId,
//     postId: postId,
//     postDescription: postDescription,
//     postHashTags: postHashTags,
//     postPrivacy: postPrivacy
// });

// export const fetchPosts = async (search) => await searchCollection.find({ $text: { 
//         $search: search, 
//         $caseSensitive: false 
//     }},
//     {
//         score: { $meta: "textScore" }
//     })
//     .sort({ score: { $meta: "textScore" } })
//     .limit(10)

// export const removePostDeleted = async (postId) => await searchCollection.findOneAndDelete({ postId: postId });


import typesenseClient from "../config/typesense.config.js";
import postSearchSchema from "../schemas/posts.search.schema.js";
import logger from "../utils/logger.util.js";

try {
    await typesenseClient.collections("posts").retrieve()
}
catch (err) {
    await typesenseClient.collections().create(postSearchSchema)
}

logger.info(`Success: Connected to Typesense Server!`)

export const savePostCreated = async (userId, postId, postDescription, postHashTags, postPrivacy, userIsDeactivated) => await typesenseClient.collections("posts").documents().create({
    id: postId,
    userId: userId,
    postId: postId, 
    postDescription: postDescription,
    postHashTags: postHashTags,
    postPrivacy: postPrivacy,
    createdAt: Date.now(),
    userIsDeactivated: userIsDeactivated ? 1 : 0
})
    
export const fetchPosts = async (search) => {
    const results = await typesenseClient.collections("posts").documents().search({
        q: search,
        query_by: "postDescription,postHashTags",
        filter_by: "postPrivacy:=Public && userIsDeactivated:=0",
        sort_by: "createdAt:desc",
        prefix: true,
        exclude_fields: "userId",
        query_by_weights: "2,1",
        typo_tokens_threshold: 3,
        per_page: 10   
    })  

    return results.hits.map(hit => hit.document)
} 

export const removePostDeleted = async (postId) => await typesenseClient.collections("posts").documents(postId).delete()

export const updatePostActivation = async (userId, activate) => await typesenseClient.collections("posts").documents(userId).update({
     userIsDeactivated: activate 
})