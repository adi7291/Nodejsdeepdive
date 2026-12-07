import os from "node:os";

/** this OS is built in module in Node js provides information about Operating system on which your Node js application is running.
 * Application might need to know which operating system it's running on , How much memory available. How many CPU core exist, where the user's
 * home directory is located.
 *
 */

const platform = os.platform();

if (platform === "win32") {
  console.log("Running on Windows");
} else if (platform === "linux") {
  console.log("Running on Linux");
} else if (platform === "darwin") {
  console.log("Running on macOS");
} else {
  console.log("Unknown operating system");
}

/**
 * arch() return CPU architecture for which the nodejs binary was compiled
 */
console.log(os.arch());
console.log(os.cpus().length); //logical CPU architecture
console.log("Total Memory", (os.totalmem() / 1024 ** 3).toFixed(2)); // give total memory
console.log("Free MMemory", os.freemem() / 1024 ** 3); //give free memory
console.log(os.homedir());
console.log("Host Name", os.hostname());
console.log("time", os.uptime() / 3600);
console.log("time", os.userInfo());
// console.log("time", os.networkInterfaces());
console.log(os.type());
console.log(os.release());
