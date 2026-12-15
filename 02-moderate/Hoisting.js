//variable Hoisting
console.log(channel);
var channel = "Mr.Beast"
name = "Pavithran";
console.log(name);
//function Hoisting
function sayHello() {
    console.log("Hello, World!");
}
sayHello();
//hello(); This will throw an error because hello is not defined yet
const hello = function() {
    console.log("Hello, Pavithran!");
}
hello();