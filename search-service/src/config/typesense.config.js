import Typesense from "typesense";
import essentialCreds from "../validators/creds.validator.js";

const typesenseClient = new Typesense.Client({
    nodes: [{
        host: "typesense",
        port: 8108,
        protocol: "http"
    }],
    apiKey: essentialCreds.TYPESENSE_API_KEY,
    connectionTimeoutSeconds: 5,
})



try {
  const result = await typesenseClient.collections('posts').documents().search({
    q: 'test',
    query_by: 'title,content'
  });

  console.log("Search result:", result);
} catch (err) {
  if (err instanceof AggregateError) {
    console.error("All Typesense attempts failed. Details:");
    for (const subErr of err.errors) {
      console.error(" -", subErr.message);
    }
  } else {
    console.error("Typesense error:", err.message);
  }
}


export default typesenseClient;