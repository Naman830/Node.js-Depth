require("./xyz.js");

const util = require("node:util"); // it is a built-in module of node.js
// module is a collection of code which is used to perform a specific task

const data = require("./data.json");
console.log(data);

const { calculateSum, calculateMultiply } = require("./calculate/index.js");
calculateSum(5, 10);
calculateMultiply(5, 10);
