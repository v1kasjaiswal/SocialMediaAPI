import logger from "./logger.util.js";

const proxyOptions = {
    proxyReqPathResolver: (req) => {
            return req.originalUrl.replace("/v1", "/api")
        },
    proxyErrorHandler: (err, res, next) => {
        logger.warn(`Error: ${err}`)

        if (err instanceof AggregateError) {
            err.errors.forEach(e => console.error('Inner error:', e));
          } else {
            console.error(err);
          }

        res.status(500).json({
            status: 500,
            success: false,
            message: err.message || "Error: Internal Server Error "+err
        })
    }
}

export default proxyOptions;