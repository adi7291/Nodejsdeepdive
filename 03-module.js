const fs = require("node:fs");
// const fs = require("fs"); //Built in module
// const data = fs.readFileSync("03-modules.txt", "utf-8");
// console.log(data);

console.log("start");
setTimeout(() => {
  console.log("timer1");
}, 0);
Promise.resolve().then(() => {
  console.log("Promise1");
});
setTimeout(() => {
  console.log("Timer2");
  Promise.resolve().then(() => {
    console.log("Promise2");
  });
});
fs.readFile("note.txt", "utf-8", () => {
  console.log("file");
});
Promise.resolve().then(() => {
  console.log("Promise3");
});
console.log("End");
/**
 * 1. print start
 * 2. Timer1 gets registered. its call back scheduled for the timers phase when eligible.
 * 3. Promise1 call back added to Promise Microtask queue
 * 4. Timer2 is registered. its call back scheduled for the timers phase when eligible.
 * 5. initiates asynchronous file reading using libuv thread pool. its callback will execute when the file read completes and the I/O callback becomes eligible.
 * 6. print end
 * 7. Promise3 call back is added to Promise Microtask queue.
 * 8. after synchronous execution. Nodejs process Promise Microtask queue pints Promise1,Promise3
 * 9. print Timer1
 * 10.Timer2 Promise2 callback is added to Promise Microtask queue
 * 11.file
 * 12.promise2
 */
