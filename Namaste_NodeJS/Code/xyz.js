// Module are private by default
// you see the normal js function is private scopt to the file it is defined in.

// So whatever code we write in module is private to that module because node wrapped the code in function and that function name is IIFE (Immediately Invoked Function Expression) and this function runs immediately when the module is loaded by the help of require() function.

// this is IIFE FUNCTION LOOK LIKE
(function () {
  // module wrap all your code in this function
  // that's why all your code is private to that module
})();

// this is how module and require come from parent function and this is how node wrap your code in function and make it private to that module
(function (exports, require, module, __filename, __dirname) {
  // tumhara code yahan
})();
