import { fetchProfile } from "../models/profile.model.js";
import logger from "../utils/logger.util.js";

const fetchUserProfile = async (req, res) => {
    try {
        const userName = req.params.userName;

        if (!userName) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Please Enter a Valid Username!"
            })
        }

        const userProfile = await fetchProfile(userName);

        if (!userProfile) {
            return res.status(400).json({
                status: 400,
                success: false,
                message: "Error: Invalid Username, Please Enter a Valid Username"
            })
        }

        if (userProfile.userIsDeactivated) {
            return res.status(300).json({
                status: 300,
                success: false,
                message: "Error: Requested User Account is Deactivated!"
            })
        }

        res.status(200).json({
            status: 200,
            success: true,
            message: "Success: Requested User Profile Found!",
            userProfile: userProfile
        })
    }
    catch (err) {
        logger.error(`Error: Internal Server Error! ${err}`)

        res.status(500).json({
            status: 500,
            success: false,
            message: "Error: Internal Server Error!"+err
        })
    }
}

export default fetchUserProfile;