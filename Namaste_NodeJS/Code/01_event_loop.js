const fs = require("node:fs");

const a = 100;

setImmediate(() => {
  console.log("Set Immediate");
});

fs.readFile("./file.txt", "utf-8", () => {
  console.log("File reading cb");
});

setTimeout(() => console.log("Timer expiered "), 0);

function printA() {
  console.log("a =", a);
}

printA();
console.log("last line of code");
