const fs = require("fs");

setTimeout(() => console.log("timer1"));
setImmediate(() => console.log("Immediate1..."));
fs.readFile("note.txt", "utf-8", () => {
  console.log("IO polling finishes...");
  setTimeout(() => console.log("timer2"));
  setImmediate(() => console.log("Immediate2..."));
});
console.log("Top Level..");
