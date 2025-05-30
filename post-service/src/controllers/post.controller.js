import logger from "../utils/logger.util.js";
import validatePostSchema, { validateUpdatePostSchema } from "../validators/post.validator.js";
import * as postModelHandlers from "../models/post.model.js";
import { publishEvent } from "../utils/amqp.util.js";

const invalidateCache = async (req, postId) => {
  const postKey = `post:${postId}`
  await req.redisClient.del(postKey);

  const cachedKeys = await req.redisClient.keys("posts:*")
  if (cachedKeys.length > 0) {
    await req.redisClient.del(cachedKeys);
  }
}

export const createPost = async (req, res) => {
  try {
    if (!req.body) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: All Fields are Mandatory!",
      });
    }

    const { postDescription, postMedia, postPrivacy, postHashTags } = req.body;

    const { error } = validatePostSchema(
      postDescription,
      postMedia,
      postPrivacy,
      postHashTags
    );

    if (error) {
      logger.warn("Error: Post Microservice - Create Post", error.details[0].message);

      return res.status(300).json({
        status: 300,
        success: false,
        message:
          error.details[0].message.replace(/"/g, "") ||
          "Error: All Fields are Required for Creating a Post",
      });
    }

    const newPost = await postModelHandlers.createNewPost(req.userId, postDescription, postMedia, postPrivacy, postHashTags)

    await invalidateCache(req, newPost._id.toString());

    if (!newPost) {
      return res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Unable to Create New Post"
      })
    }

    await publishEvent("post.created", {
      userId: newPost.userId,
      postId: newPost._id,
      postDescription: newPost.postDescription,
      postHashTags: newPost.postHashTags,
      postPrivacy: newPost.postPrivacy,
    })

    res.status(201).json({
      status: 201,
      success: true,
      message: "Success: New Post Created Successfully!",
      newPost: newPost
    })
  } catch (err) {
    logger.error("Error: Post Microservice - Internal Server Error", err);

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error" + err,
    });
  }
};

export const getAllPosts = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;

    const limit = parseInt(req.query.limit) || 10;

    const skip = (page - 1) * limit;

    const totalPosts = await postModelHandlers.fetchPostsCount();
    
    const maxPages = Math.ceil(totalPosts / limit);

    const sortBy = req.query.sortBy || "createdAt";

    const order = req.query.order === "asc" ? 1 : -1

    const sort = { [sortBy]:  order }

    const cacheKey = `posts:${page}:${limit}:${sort}:${order}`

    const cachedKeys = await req.redisClient.get(cacheKey)

    if (cachedKeys) {
      return res.status(200).json({
        status: 200,
        success: true,
        message: "Success using Cached Data",
        page: page,
        limit: limit, 
        skip: skip,
        maxPages: maxPages,
        posts: JSON.parse(cachedKeys)
      })
    }

    let allPosts = await postModelHandlers.fetchAllPosts(limit, skip, sort)

    if (allPosts.length === 0) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: Currently There are No Posts to Display!"
      })
    }

    allPosts = allPosts.filter(post => req.userId.toString() === post.userId.toString())

    await req.redisClient.setex(cacheKey, 300, JSON.stringify(allPosts))

    res.status(200).json({
      status: 200,
      success: true,
      message: "Success: Fetched All Posts",
      page: page,
      limit: limit, 
      skip: skip,
      maxPages: maxPages,
      data: allPosts
    })
  }
  catch (err) {
    logger.error("Error: Post Service - Get All Posts", err)

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"+err
    })
  }
}

export const getPostById = async (req, res) => {
  try {
    const postId = req.params.postId;

    const cacheKey = `post:${postId}`

    const cachedPost = await req.redisClient.get(cacheKey);

    if (cachedPost) {
      return res.status(200).json({
        status: 200,
        success: true,
        message: "Success using Cache",
        post: JSON.parse(cachedPost)
      })
    }

    const doesPostExists = await postModelHandlers.fetchPostById(postId);

    if (!doesPostExists) {
      logger.warn("Error: Post Microservice - Post Doesn't Exist")

      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Requested Post ID Doesn't Exists!"
      })
    }

    if (doesPostExists.userIsDeactivated) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: Requested Post's User Profile Is Deactivated!"
      })
    }

    if (doesPostExists.postPrivacy === "Private" && req.userId.toString() !== doesPostExists.userId.toString()) {
      return res.status(403).json({
        status: 403,
        success: false,
        message: "Error: Post Associated With This User Account Is Private!"
      })
    }

    await req.redisClient.setex(cacheKey, 3600, JSON.stringify(doesPostExists));

    res.status(200).json({
      status: 200,
      success: true,
      message: "Post Id Found!",
      post: doesPostExists
    })
  }
  catch (err) {
    logger.error("Error: Post Service - Get All Posts")

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"+err
    })
  }
}

export const updatePostById = async (req, res) => {
  try { 
    const postId = req.params.postId;

    if (!postId) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Post ID is a Mandatory Field!"
      })
    }

    const postToBeUpdated = await postModelHandlers.fetchPostById(postId);

    if (!postToBeUpdated) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Invalid or Requested Post ID Doesn't Exists!"
      })
    }

    if (postToBeUpdated.userId.toString() !== req.userId) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: Only Owner of the Post Can Update the Post!"
      })
    }

    if (postToBeUpdated.userIsDeactivated) {
      return res.status(403).json({
        status: 403,
        success: false,
        message: "Error: Requested Post Id Can't Be Updated Because Profile Is Deactivated!"
      })
    }

    const { postDescription, postPrivacy, postHashTags } = req.body;

    const { error } = validateUpdatePostSchema(
      postDescription,
      postPrivacy,
      postHashTags
    );

    if (error) {
      logger.warn("Error: Post Update Validation Error!", error.details[0].message);

      return res.status(300).json({
        status: 300,
        success: false,
        message: error.details[0].message.replace(/"/g, "") || "Error: Something Went Wrong, While Validating Update Data!",
      });
    }

    const updatedPost = await postModelHandlers.updatePostById(postId, postDescription, postPrivacy, postHashTags);

    if (!updatedPost) {
      return res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Something Went Wrong, While Update Post!"
      })
    }

    await invalidateCache(req, postId);

    await publishEvent("post.updated", {
      postId: postId,
      postDescription: postDescription,
      postPrivacy: postPrivacy,
      postHashTags: postHashTags
    })

    res.status(200).json({
      status: 200,
      success: true,
      message: "Success: Post Updated Successfully!"
    })
  }
  catch (err) {
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"+err
    })
  }
}

export const deletePostById = async (req, res) => {
  try {
    const postId = req.params.postId;

    const doesPostExists = await postModelHandlers.fetchPostById(postId);

    if (!doesPostExists) {
      logger.warn("Error: Post Microservice - Requested Post Doesn't Exists")

      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Requested Post Id Doesn't Exists!"
      })
    }

    if (doesPostExists.userId.toString() !== req.userId) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: Only Original Creator of Post Can Delete It."
      })
    }

    // Publish Media Deleting Event
    await publishEvent("post.deleted", {
      postId: postId,
      userId: req.userId,
      mediaIds: doesPostExists.postMedia
    })

    const deletedPost = await postModelHandlers.deletePostById(postId);

    if (!deletedPost) {
      logger.error("Error: Post Microservice - Unable to Delete Requested Post Id")

      return res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Unable to Delete Requested Post Id"
      })
    }

    await publishEvent("post.deleted", {
      postId: postId
    })

    await invalidateCache(req, deletedPost._id.toString());

    res.status(200).json({
      status: 200,
      success: true,
      message: "Requested Post Id Deleted Successfully!"
    })
  }
  catch (err) {
    logger.error("Error: Post Service - Delete a Post", err)

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"+err
    })
  }
}