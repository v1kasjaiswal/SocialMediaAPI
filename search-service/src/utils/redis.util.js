import { Redis } from "ioredis";
import essentialCreds from "../validators/creds.validator.js";

const redisClient = new Redis(essentialCreds.REDIS_URI);

export default redisClient;