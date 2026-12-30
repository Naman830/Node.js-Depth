const crypto = require("node:crypto");

console.log("Hello Wolds");

var a = 1078698;
var b = 20986;

// key gernation is actually cpu intensive task and it will block the event loop for a while
crypto.pbkdf2Sync("password", "salt", 5000000, 50, "sha512");
console.log("first key");

// password based key derivation function (pbkdf2) is a blocking function
crypto.pbkdf2("password", "salt", 50000, 50, "sha512", (err, key) => {
  console.log("Second Key taiyaar!"); // baad mein chalega
});

function multiplyFn(x, y) {
  const result = a * b;
  return result;
}

var c = multiplyFn(a, b);

console.log(c);
