const fs = require("fs");

setImmediate(() => {
  console.log("Set Immediate");
});

setTimeout(() => console.log("Timer expiered "), 0);

Promise.resolve("Promise").then((res) => console.log("Promise"));

fs.readFile("./file.txt", "utf-8", () => {
  setTimeout(() => console.log("2nd timer"), 0);

  process.nextTick(() => console.log("2nd proccess.nexttick"));

  setImmediate(() => {
    console.log("2nd Set Immediate");
  });

  console.log("File Reading CB");
});

process.nextTick(() => console.log("1st proccess.nexttick"));

console.log("last line of the code");

/*
1. last line of the code
2. 1st process.nexttick
3. promise
4. timer expiered 
5. set immediate
6. file reading cb
7. 2nd process nexttick
8. 2nd set immediate
9. 2nd timer
*/
