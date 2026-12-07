/**
 * Built in Module
 * security related task
 *  Creating random UUID,IDs
 *  Creating secure Token
 * hashing data
 * to verify of the data was not changed
 * encryption/decryption
 *
 */
import crypto from "node:crypto";

const requestId = crypto.randomUUID();
console.log("universal unique identifier", requestId);

/**
 * createHash()
 * create hash using Hashing algorithm
 */
const hash = crypto.createHash("sha256"); // create hash object using sha256. we have sha512 also and many other algorithm.
hash.update("Ramesshlal"); //supplied the data "ramesshlal" to hash . update supplies the data and digest finalize the hashing operation.
const result = hash.digest("hex"); //stored the hashed in hexadecimal
console.log(result);
function generateHash(data: string) {
  return crypto.createHash("sha256").update(data).digest("hex");
}
console.log(generateHash("Ramesshlal"));
console.log(generateHash("ramesshlal"));
/**
 * randomBytes()
 * generates cryptographically random bytes::
 * can be used for password reset Token
 * session identifiers
 * verification tokens
 */
const randomValue = crypto.randomBytes(16);
console.log("random value", randomValue);
console.log("random value", randomValue.toString("hex"));
function generateToken() {
  return crypto.randomBytes(8).toString("hex");
}
console.log("RANDOM BYTES", generateToken());
/**
 * randomInt()
 */
function generateOTP() {
  return crypto.randomInt(10000, 100000);
}
console.log("rANDOM INTEGER", generateOTP());
console.log(generateOTP());

/**
 * HMAC =hash based message authentication code
 * hashing is data==> hashed===>Output
 * HMAC is data + secrete code ====> output
 */
function generateHmac(inputData: string) {
  return crypto
    .createHmac("sha256", "secreteKey")
    .update(inputData)
    .digest("hex");
}
console.log("HMAC", generateHmac("ramesshlal"));
