//It Allows the unique values of the Array to be stored in the Set object
let numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 1, 2, 3, 4, 5];
let uniqueNumbers = new Set(numbers);
console.log(uniqueNumbers);
let colors = new Set();
colors.add('red');
colors.add('green');
colors.add('blue');
console.log(colors);
//set methods
console.log(colors.has('red')); // true
colors.delete('green');
console.log(colors); // Set { 'red', 'blue' }
console.log(colors.size); // 2
console.log(colors.clear()); // undefined
console.log(colors); // Set {}
colors.add('yellow');
console.log(colors); // Set { 'red', 'blue', 'yellow' }
console.log(colors.keys()); // SetIterator { 'red', 'blue', 'yellow' }
colors.add(function() {
    console.log('Hello, world!');
});
console.log(colors); // Set { 'red', 'blue', 'yellow', [Function (anonymous)] }
colors.forEach(function(value) {
    console.log(value);
});