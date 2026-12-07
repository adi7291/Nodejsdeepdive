const fs = require("fs");
const crypto = require("crypto");
const { log } = require("console");

const start = Date.now();
setTimeout(() => console.log("Timer1"), 0);
setImmediate(() => console.log("Immediate-1"));

// File reading IO polling
fs.readFile("note.txt", "utf-8", () => {
  console.log("IO polling finishes");
  setTimeout(() => console.log("Timer2"), 0);
  setImmediate(() => console.log("Immediate-2"));
});
// CPU intensive task
crypto.pbkdf2("Password1", "salt1", 100000, 512, "sha512", () => {
  console.log(`${Date.now() - start}, Password-1 done`);
});
crypto.pbkdf2("Password2", "salt2", 100000, 512, "sha512", () => {
  console.log(`${Date.now() - start}, Password-2 done`);
});
crypto.pbkdf2("Password3", "salt3", 100000, 512, "sha512", () => {
  console.log(`${Date.now() - start}, Password-3 done`);
});
crypto.pbkdf2("Password4", "salt4", 100000, 512, "sha512", () => {
  console.log(`${Date.now() - start}, Password-4 done`);
});

console.log("toplevel code");

// When node incounter CPU intensive task it has by default 4 thread pool and the eventloop offloads these task to thread pool and the 4 task will take almost same time to execute. we can control the Number of thread and change upto 218 thread . This makes the Node Js application 

