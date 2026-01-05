import bcrypt from "bcryptjs";

import crypto from "crypto";

export const dohashvalue = (value, saltValue) => {
  const result = bcrypt.hash(value, saltValue);
  return result;
};

export const dohashvalidation = (value, hashedValue) => {
  const result = bcrypt.compare(value, hashedValue);
  return result;
};

export const hmacProcess = (value, key) => {
  const result = crypto.createHmac("sha256", key).update(value).digest("hex");
  return result;
};
