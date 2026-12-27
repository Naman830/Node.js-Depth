// require("./xyz.js")
// const obj = require("./sum.js")
import {calculateSum} from "./sum.js"
// through require we can import the xyz.js file and execute it in this file
// 2nd this code will run after xyz.js is executed 


calculateSum(5, 10)
// console.log(obj.x)


// console.log(this) // this is used only in browser
// console.log(global) // this is used only in node
// console.log(globalThis) // this is used in both browser and node


