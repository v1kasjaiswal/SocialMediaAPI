const profileSearchSchema = {
    name: "profiles",
    fields: [
        { name: "userId", type: "string" },
        { name: "userName", type: "string", sort: true },
        { name: "userRealName", type: "string" },
        { name: "userEmail", type: "string" },
        { name: "userProfilePic", type: "string" },
        { name: "userRole", type: "string", facet: true },
        { name: "userHasVerifiedBadge", type: "int32", facet: true },
        { name: "userIsDeactivated", type: "int32", facet: true }
    ],
    default_sorting_field: "userName"
}

export default profileSearchSchema;