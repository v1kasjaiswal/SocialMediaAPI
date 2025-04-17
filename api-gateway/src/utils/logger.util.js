import winston from "winston";

const logger = winston.createLogger({
    level: process.env.NODE_ENV === "PRODUCTION" ? "info" : "debug",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({ stack: true }),
        winston.format.json(),
        winston.format.prettyPrint(),
        winston.format.splat()  //* String Interpolation
    ),
    defaultMeta: { service: "API Gateway Service" },
    transports: [
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple()
            )
        }),
        new winston.transports.File({ filename: "error.log", level: "error" }),
        new winston.transports.File({ filename: "combined.log" })
    ]
})

export default logger;