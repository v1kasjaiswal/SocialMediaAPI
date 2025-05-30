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
import redisClient from "../utils/redis.util.js";

try {
    await typesenseClient.collections("posts").retrieve()
}
catch (err) {
    await typesenseClient.collections().create(postSearchSchema)
}

logger.info(`Success: Connected to Typesense Server!`)

export const savePostCreated = async (userId, postId, postDescription, postHashTags, postPrivacy) => await typesenseClient.collections("posts").documents().create({
    id: postId,
    userId: userId,
    postId: postId, 
    postDescription: postDescription,
    postIsEdited: 0,
    postHashTags: postHashTags,
    postPrivacy: postPrivacy,
    createdAt: Date.now(),
})

export const savePostUpdated = async (postId, postDescription, postPrivacy, postHashTags) => await typesenseClient.collections("posts").documents().update({
    id: postId,
    postDescription: postDescription,
    postIsEdited: 1,
    postPrivacy: postPrivacy,
    postHashTags: postHashTags
})

export const fetchPosts = async (search) => {
    const results = await typesenseClient.collections("posts").documents().search({
        q: search,
        query_by: "postDescription,postHashTags",
        filter_by: "postPrivacy:=Public",
        sort_by: "createdAt:desc",
        prefix: true,
        query_by_weights: "2,1",
        typo_tokens_threshold: 3,
        per_page: 50   
    })  

    const deactivatedUserIds = await redisClient.smembers("deactivated:userIds");

    const filteredPosts = results.hits.filter(hit => !deactivatedUserIds.includes(hit.document.userId))
                                      .map(hit => hit.document)


    logger.info(filteredPosts);
                            
    return filteredPosts.slice(0, 10);
} 

export const removePostDeleted = async (postId) => await typesenseClient.collections("posts").documents(postId).delete()