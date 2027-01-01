const fs = require("fs");

setImmediate(() => console.log("setImmediate"));

setTimeout(() => console.log("Timer expiered "), 0);

Promise.resolve("Promise").then((res) => console.log("Promise"));

fs.readFile("./file.txt", "utf-8", () => {
  console.log("File reading cb");
});

process.nextTick(() => {
  process.nextTick(() => console.log("inner Nexttick"));
  console.log("nextTick");
});

console.log("last line of the code");

/*
1. last line of the code
2. nexttick
3. inner nexttick
4. promise
5. timer expiered
6. setImmediate
7. file reading cb
*/
