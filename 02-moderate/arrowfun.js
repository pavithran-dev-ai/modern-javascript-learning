//normal function
function Hello(){
    console.log("Hello, World!");
}
Hello();
//fun expression
const greet = function(name){
    console.log(`Hello, ${name}!`);
}
greet("Pavithran"); // Hello, Pavithran!
//anoymous function
const sayHi = function(){
    console.log("Hi!");
}
sayHi(); // Hi!
//Arrow function
const greet1 = () => {
      console.log("Vanakkam Guys!")
}
greet1();
//single Argument
const square = (x) => {
    return x * x
}
const result = square(5);
console.log(result); // 25
//multiple Arguments
const add = (a, b) => {
    return a + b;
}
const sum = add(3, 4);
console.log(sum); // 7
//single line
const multiply = (a, b) => a * b;
const product = multiply(2, 3);
console.log(product); // 6