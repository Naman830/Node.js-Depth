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

// ===================================================================================
// require() 5 steps
// ===================================================================================

/*
STEP 1:Resolving the module path 
* find the local path ./
* find the json file package.json main property
* find the index.js file in the folder 
* ETC, check what type of data is exported from the module and how to use it

STEP 2: Loading the module
* file content is loaded into memory 

STEP 3: Wrapping the module code
* wrap code inside iife function and make it private to that module

STEP 4: Evaluating the module code
* run the code inside the module and execute it

STEP 5: Caching the module
* store the module in cache so that next time when we require the same module it will not load it again from disk but will return the cached version of the module
*/
