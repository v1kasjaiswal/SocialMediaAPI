import Imagekit from "imagekit";
import essentialCreds from "../validators/creds.validator.js";

const imageKitConfig = new Imagekit({
    publicKey: essentialCreds.IMAGEKIT_PUB_KEY,
    privateKey: essentialCreds.IMAGEKIT_PRV_KEY,
    urlEndpoint: essentialCreds.IMAGEKIT_ENDPOINT,
})

export default imageKitConfig