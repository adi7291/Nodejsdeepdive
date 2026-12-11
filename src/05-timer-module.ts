/**
 * Node js timer module is different from the Browser Timer API.
 * it is used for delayed tasks,scheduled operations, periodic monitoring and controlling when callback executed.
 * setTimeout and setInterval is available globally so we do not need to import it explecitely.
 */

// console.log("START");
// setTimeout(() => {
//   console.log("Timer");
// }, 5000);
// console.log("END");
//============================================================================
/**
 * setTimeout guaranteed to execute exactly after 3 seconds??
 * NO, the setTimeout callback is not eligible to execute before the requested delay has elapsed. the reason for that is the event loop might be busy in handling other request based on priorities.
 */

// console.log("START");
// setTimeout(() => {
//   console.log("Timer");
// }, 500);

// const start = Date.now();
// while (Date.now() - start < 1000) {
//   console.log("wait for timer to execute");
// }
// console.log("END");
/**
 * the timer scheduled for .5 second
 * but the javascript blocks the execution for 1 second then timer gets executed
 */
//============================================================================
console.log("timer started");
const timerId = setTimeout(() => {
  console.log("Timer will not run");
}, 1000);
clearTimeout(timerId);
console.log("Timer cancelled");
/**
 * setInterval(callback,delay,...args).this will execute repeatedly untile timer has finished
 */
let count: number = 0;
const interval = setInterval(() => {
  count++;
  console.log(`Count:${count}`);
  if (count === 5) {
    clearInterval(interval);
    console.log("Interval stopped");
  }
}, 1000);
