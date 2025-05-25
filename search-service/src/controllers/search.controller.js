import logger from "../utils/logger.util.js";
import * as postsSearchModelHandlers from "../models/posts.search.model.js";
import * as profilesSearchModelHandlers from "../models/profiles.search.model.js";

export const searchPosts = async (req, res) => {
  try {
    const { searchQuery } = req.query;

    if (!searchQuery) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Search Query Field is Mandatory!"
      })
    }

    const results = await postsSearchModelHandlers.fetchPosts(searchQuery);

    if (results.length === 0) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Warn: No Posts Match the Specified Search Text!",
      });
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Success: Fetched Requested Posts",
      posts: results,
    });
  } catch (err) {
    logger.error("Error: Something Went While Searching" + err);
    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Something Went Wrong!" + err,
    });
  }
};

export const searchProfiles = async (req, res) => {
  try{
    const { searchQuery }  = req.query;

    if (!searchQuery) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: Search Query Field is Mandatory!"
      })
    }

    const results = await profilesSearchModelHandlers.fetchProfiles(searchQuery);

    if (results.length === 0) {
      return res.status(400).json({
        status: 400,
        success: false,
        message: "Error: There are No Matching Profiles With This Username!"
      })
    }

    res.status(200).json({
      status: 200,
      success: true,
      message: "Success: Some Matching Profiles Found!",
      profiles: results
    })
  }
  catch (err) {
    logger.error("Error: Something Went Wrong, While Searching"+err)

    res.status(500).json({
      status: 500,
      success: false,
      message: "Error: Internal Server Error!"+err
    })
  }
}