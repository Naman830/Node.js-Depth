const fs = require("fs");
const a = 100;

setImmediate(() => console.log("setImmediate"));

Promise.resolve("Promise").then((res) => console.log("Promise"));

fs.readFile("./file.txt", "utf-8", () => {
  console.log("File reading cb");
});

setTimeout(() => {
  console.log("time expiered");
}, 0);

process.nextTick(() => console.log("proccess.nexttick"));

function printA() {
  console.log("a =", a);
}

printA();
console.log("last line of code");

// 100
// last line of code
// process.nexttick
// promise
// time expiered
// setImmediate
// file reading cb
