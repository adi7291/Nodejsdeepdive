// if we remove these  code like sum and multiply in different file then this become one module. This will make our main file clean and we can use these module in the required files.
/**
 * require is a function and it takes path as argument and its return value is module.exports
 */
const sum = require("./sum");
const multiply = require("./multiply");
console.log(multiply(1, 2, 3, 4));
console.log(sum(10, 20, 30));
