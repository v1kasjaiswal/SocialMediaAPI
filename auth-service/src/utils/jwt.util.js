import jsonwebtoken from "jsonwebtoken";
import essenstialCreds from "../validators/creds.validator.js";
import crypto from "crypto";

export const generateJWTToken = (payloadData, expiresIn) =>
  jsonwebtoken.sign(payloadData, essenstialCreds.JWT_SECRET, {
    expiresIn: expiresIn,
});

export const generateRefreshToken = () => {
  let refreshToken = crypto.randomBytes(32).toString("hex");
  let expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);

  return { refreshToken, expiresAt }
};

export const verifyJWTToken = (jwtToken) => jsonwebtoken.verify(jwtToken, essenstialCreds.JWT_SECRET);