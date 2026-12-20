//spread it allows an iterable such as an array or string to be expanded in places where zero or more arguments (for function calls) or elements (for array literals) are expected, or an object expression to be expanded in places where zero or more key-value pairs (for object literals) are expected.
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const arr3 = [...arr1,10, ...arr2];
console.log(arr3); // [1, 2, 3, 4, 5, 6]
//uses
//1.function Arguments
const numbers = [3,5,7]
function sum(x,y,z){
    return x + y + z;
}
const result = sum(...numbers)
console.log(result);
//2.Array literals
//3.conditionally
const issummer = true;
const food = [...arr1,...(issummer ? ['Watermelon']:[]),...arr2,...arr3];
console.log(food);
//4.object literals
const car = {
    brand:'Maruti Suzuki',
    model:'XL6'
}
const carExtrainfo = {
    engine:12345,
    color:'Red'
}
Object.assign(car,carExtrainfo)
console.log(car);
const result1 = {...car,...carExtrainfo,color: 'Green'};
console.log(result1);