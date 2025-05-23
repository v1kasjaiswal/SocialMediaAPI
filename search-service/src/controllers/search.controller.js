import logger from "../utils/logger.util.js"
import * as searchModelHandlers from "../models/search.model.js"

export const searchPosts = async (req, res) => {
    try {
        const { searchQuery } = req.query

        const results = await searchModelHandlers.fetchPosts(searchQuery);

        if (results.length === 0) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Warn: No Posts Match the Specified Search Text!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Fetched Requested Posts",
            posts: results
        })
    }
    catch (err) {
        logger.error("Error: Something Went While Searching"+err)
        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Something Went Wrong!"+err
        })
    }
}

