function sum(...nums) {
  return nums.reduce((acc, curr) => acc + curr, 0);
}
module.exports = sum;

/**
 * Difference between module.exports and exports.
 * module.exports is actual object that a module export in Nodejs
 * exports is a reference to module.exports.
 * if we are exporting multiple things from a module we can use individual export 
 * 
 */