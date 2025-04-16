import { authDB } from "./user.auth.model.js";
import refreshTokenSchema from "../schemas/refresh.token.schema.js";

const refreshTokenCollection = authDB.model("refreshtoken", refreshTokenSchema);