let a = 10786;
let b = 20987;

console.log("Start");

setTimeout(() => {
  console.log("Timer wala!");
}, 0);

console.log("End");

function multiplyFn(x, y) {
  return x * y;
}
let c = multiplyFn(a, b);

console.log(c); // 226365782
