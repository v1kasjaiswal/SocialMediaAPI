import Typesense from "typesense";
import essentialCreds from "../validators/creds.validator.js";

const typesenseClient = new Typesense.Client({
    nodes: [{
        host: "localhost",
        port: 8108,
        protocol: "http"
    }],
    apiKey: essentialCreds.TYPESENSE_API_KEY,
    connectionTimeoutSeconds: 5,
})

export default typesenseClient;