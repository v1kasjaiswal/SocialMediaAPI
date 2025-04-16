import cors from "cors";

const corsConfig = () => cors({
    origin: (origin, callback) => {
        const allowedOrigins = [ "http://localhost:3001", "https://localhost:3002" ]

        if (allowedOrigins.includes(origin)) {
            callback(null, true)
        }
        else {
            callback(new Error("Origin Not Allowed By CORS"))
        }
    },
    methods: ["GET", "POST", "DELETE"],
    credentials: true,
    allowedHeaders: ["Authorization", "Content-Type"],
    maxAge: 600,
    preflightContinue: false,
    optionsSuccessStatus: 209
})

export default corsConfig;