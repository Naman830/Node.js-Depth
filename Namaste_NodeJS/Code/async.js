const fs = require("fs");
const https = require("https");

console.log("Hello World");

var a = 1078698;
var b = 20986;

fs.readFileSync("./file.txt", "utf-8"); // blocking code it block the main thread and wait for the file to be read
console.log("content of file.txt is read successfully");

https.get("https://jsonplaceholder.typicode.com/todos/1", (res) => {
  console.log("Fetched Data succesfully");
});

setTimeout(() => {
  console.log("setTimeout called after 5 second");
}, 5000);

fs.readFile("./file.txt", "utf-8", (err, data) => {
  console.log("File Data : ", data);
});

function multiplyFn(x, y) {
  const result = a * b;
  return result;
}

var c = multiplyFn(a, b);

console.log(c);
