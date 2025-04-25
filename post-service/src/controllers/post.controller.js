import logger from "../utils/logger.util.js";
import validatePostSchema from "../validators/post.validator.js";
import * as postModelHandlers from "../models/post.model.js";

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

    const newPost = await postModelHandlers.createNewPost(req.userInfo.userId, postDescription, postMedia, postPrivacy, postHashTags)

    if (!newPost) {
      return res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Unable to Create New Post"
      })
    }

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
    const allPosts = await postModelHandlers.fetchAllPosts()

    if (allPosts.length === 0) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: Currently There are No Posts to Display!"
      })
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Success: Fetched All Posts",
      data: all
    })
  }
  catch (err) {
    logger.error("Error: Post Service - Get All Posts")

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"
    })
  }
}

export const getPostById = async (req, res) => {
  try {
    const postId = req.params.postId;

    const doesPostExists = await postModelHandlers.fetchPostById(postId);

    if (!doesPostExists) {
      logger.warn("Error: Post Microservice - Post Doesn't Exist")

      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Requested Post ID Doesn't Exists!"
      })
    }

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
      message: "Error: Internal Server Error!"
    })
  }
}

export const deletePostById = async (req, res) => {
  try {
    const postId = req.query.id;

    const doesPostExists = await postModelHandlers.fetchPostById(postId);

    if (!doesPostExists) {
      logger.warn("Error: Post Microservice - Requested Post Doesn't Exists")

      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Requested Post Id Doesn't Exists!"
      })
    }

    if (doesPostExists.userId !== req.userInfo.userId) {
      return res.status(300).json({
        status: 300,
        success: false,
        message: "Error: Only Original Creator of Post Can Delete It."
      })
    }

    const deletedPost = await postModelHandlers.deletePostById(postId);

    if (!deletedPost) {
      logger.error("Error: Post Microservice - Unable to Delete Requested Post Id")

      return res.status(500).json({
        status: 500,
        success: false,
        message: "Error: Unable to Delete Requested Post Id"
      })
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Requested Post Id Deleted Successfully!"
    })
  }
  catch (err) {
    logger.error("Error: Post Service - Get All Posts")

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"
    })
  }
}