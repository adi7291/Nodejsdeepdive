/**
 * we will learn about module
 * types of module
 * which one is better to use
 *
 */

var num = 100; // is it a global variable in node js?
console.log(num);

global.num2 = 200;
console.log(num2); // this will be in global variable

function sum(...nums) {
  return nums.reduce((curr, acc) => curr + acc, 0);
}
console.log(sum(10, 20, 30));

function multiply(...nums) {
  return nums.reduce((acc, curr) => acc * curr, 1);
}
console.log(multiply(1, 2, 3, 4));
