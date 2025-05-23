import winston from "winston";
import essentialCreds from "../validators/creds.validator.js";

const logger = winston.createLogger({
    level: essentialCreds.NODE_ENV === "PRODUCTION" ? "info" : "debug",
    format: winston.format.combine( 
        winston.format.timestamp(),
        winston.format.json(),
        winston.format.prettyPrint(),
        winston.format.splat(),
        winston.format.errors({ stack: true })
    ),
    defaultMeta: { service: "Post Microservice" },
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.prettyPrint(),
                winston.format.simple()
            )
        }),
        new winston.transports.File({ filename: "error.log", level: "error" }),
        new winston.transports.File({ filename: "combined.log" })
    ]
}) 

export default logger;