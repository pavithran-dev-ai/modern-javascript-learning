//javascript closure example
//closure:it is an feature,where an input function has access to the outer function's variables even after the outer function has returned.
function outerFunction(outerVariable) {
    // This is the inner function that forms a closure
    function innerFunction(innerVariable) {
        console.log(outerVariable); // Accessing outer function's variable
        console.log(innerVariable); // Accessing inner function's variable
    }
    return innerFunction;
}
const function1 = outerFunction("I am from outer function");
const function2 = outerFunction("I am from outer function 2");
console.log(function1("I am from inner function")); // Output: I am from outer function
console.log(function2("I am from inner function 2")); // Output: I am from outer function 2
function outer(){
    let name = "Pavithran";
    function inner(){
        console.log(name);
    }
    inner();
}
outer(); // Output: Pavithran
