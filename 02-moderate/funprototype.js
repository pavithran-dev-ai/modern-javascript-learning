//different ways to create an function in javascript
//Function constructor
const students = new Function(
    'firstname',
    'lastname',
    'return `Hello ${firstname} ${lastname}`'
);
console.log(students('pavithrsn','mamitha'));
function greetname(fname,lname){
    return `Hello ${fname} ${lname} your fav color is ${this.favcolor}`;
}
//function call method is used to invoke a function with a specific this value and arguments provided individually.
const result = greetname.call({favcolor: 'blue'},'Pavi','thran');
console.log(result);
const result2 = greetname.call({favcolor: 'black'},'vijay','Trisha');
console.log(result2);
//2.function apply
const result3 = greetname.apply({favcolor: 'green'}, ['suresh', 'kumar']);
console.log(result3);
const numbers = [5, 6, 2, 3, 7];
const max = Math.max.apply(null, numbers); // returns 7
console.log(max);
const max2 = Math.max.apply(null, [5, 6, 2, 3, 7]); // returns 7
console.log(max2);
//3. function bind
const boundGreetName = greetname.bind({favcolor: 'red'});
const result4 = boundGreetName('Alice', 'Bob');
console.log(result4);
const max3 = Math.max.bind(null, ...numbers);
console.log(max3());
