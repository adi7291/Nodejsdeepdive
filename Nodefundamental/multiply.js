// How we can export the module  and import
function multiply(...nums) {
  return nums.reduce((acc, curr) => acc * curr, 1);
}

module.exports = multiply;
