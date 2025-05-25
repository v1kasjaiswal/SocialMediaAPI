import typesenseClient from "../config/typesense.config.js";
import profileSearchSchema from "../schemas/profiles.search.schema.js";
import logger from "../utils/logger.util.js";

try { 
    await typesenseClient.collections("profiles").retrieve()
}
catch (err) {
    await typesenseClient.collections().create(profileSearchSchema)
}

logger.info("Success: Connected to Typesense Server!")

export const saveProfileCreated = async (userId, userName, userRealName, userProfilePic, userRole, userHasVerifiedBadge, userIsDeactivated) => await typesenseClient.collections("profiles").documents().create({
    id: userId,
    userId: userId,
    userName: userName,
    userRealName: userRealName, 
    userProfilePic: userProfilePic,
    userRole, userRole, 
    userHasVerifiedBadge: userHasVerifiedBadge,
    userIsDeactivated: userIsDeactivated
})

export const fetchProfiles = async (search) => {
    const results = await typesenseClient.collections("profiles").documents().search({
        q: search,
        query_by: "userName,userRealName",
        filter_by: "userIsDeactivated:=0",
        prefix: true,
        exclude_fields: "userId",
        query_by_weights: "1,2",
        typo_tokens_threshold: 3,
        per_page: 10
    })

    return results.hits.map(hit => hit.document)
}