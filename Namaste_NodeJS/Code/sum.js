console.log("Sum Module Executed")
var x = "Hello World"

function calculateSum(a, b) {
    const sum = a + b
    console.log(sum)
}

// for private variable and function we can use module.exports to export them and use them in other files
module.exports = {
    x:x,
    calculateSum: calculateSum
}