import jsonwebtoken from "jsonwebtoken";
import essenstialCreds from "../../creds.validate.js";
import crypto from "crypto";

export const generateJWTToken = (payloadData, expiresIn) =>
  jsonwebtoken.sign(payloadData, essenstialCreds.JWT_SECRET, {
    expiresIn: expiresIn,
  });

export const generateRefreshToken = () => {
  const refreshToken = crypto.randomBytes(32).toString("hex");
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + 7);
};

export const verifyJWTToken = (jwtToken) =>
  jsonwebtoken.verify(jwtToken, essenstialCreds.JWT_SECRET);
