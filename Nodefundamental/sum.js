function sum(...nums) {
  return nums.reduce((acc, curr) => acc + curr, 0);
}
module.exports = sum;
