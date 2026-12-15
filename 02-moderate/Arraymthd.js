//foreach()
const fruits = ["apple","orange","banana"]
fruits.forEach((fruit) => {
    console.log(fruit.toUpperCase()) 
})
//map() it creates a new array with the results of calling a provided function on every element in the calling array
const upperCaseFruits = fruits.map((fruit) => {
    return fruit.toUpperCase()
})
console.log(upperCaseFruits);
//filter
const names = ["pavi" ,"hari","sudharsan","vishal","Thangaraj"]
const result = names.filter((name) => name.length>4);
console.log(result);
//find() it returns the value of the first element in the array that satisfies the provided testing function
const numbers = [1,2,3,4,5,6]
const found = numbers.find((number) => number > 4);
console.log(found);
//at() it returns the element at the specified index
const at = numbers.at(2);
console.log(at);
//copywithin() it copies part of an array to another location in the same array and returns it without modifying its length(target, start, end)
console.log(numbers);
const copyWithin = numbers.copyWithin(0,3,6);
console.log(copyWithin);
//entries() it returns a new Array Iterator object that contains the key/value pairs for each index in the array
const entries = numbers.entries();
for (const [index, value] of entries) {
    console.log(index, value);
}
//values() it returns a new Array Iterator object that contains the values for each index in the array
const values = numbers.values();
for (const value of values) {
    console.log(value);
}
//every() it tests whether all elements in the array pass the test implemented by the provided function
console.log(numbers);
const isEven = numbers.every((number) => number % 2 === 0);
console.log(isEven);
//fill() it changes all elements in an array to a static value, from a start index (default 0) to an end index (default array.length). It returns the modified array.
const fill = numbers.fill(0);
console.log(fill);
const fill2 = numbers.fill(5, 1, 4);
console.log(fill2);
//findlast() it returns the value of the last element in the array that satisfies the provided testing function
const num = [1,2,3,4,5,6]
const foundLast = num.findLast((number) => number < 4);
console.log(foundLast);
//findindex() it returns the index of the first element in the array that satisfies the provided testing function
const foundIndex = num.findIndex((number) => number > 4);
console.log(foundIndex);
const foundLastIndex = num.findLastIndex((number) => number < 4);
console.log(foundLastIndex);
//flat() it creates a new array with all sub-array elements concatenated into it recursively up to the specified depth
const arr = [1, 2, [3, 4, [5, 6]]];
const flat = arr.flat(2);
console.log(flat);
//flatmap() it first maps each element using a mapping function, then flattens the result into a new array
const arr2 = [1, 2, 3, 4];
const flatMap = arr2.flatMap((number) => [number * 2]);
console.log(flatMap);
//from() it creates a new, shallow-copied Array instance from an array-like or iterable object
const str = "hello";
const arrFrom = Array.from(str);
console.log(arrFrom);
//of() it creates a new Array instance with a variable number of arguments, regardless of number or type of the arguments
const arrOf = Array.of(1, 2, 3, 4);
console.log(arrOf);
//join() it joins all elements of an array into a string
const joined = fruits.join(", ");
console.log(joined);
//keys() it returns a new Array Iterator object that contains the keys for each index in the array
const keys = fruits.keys();
for (const key of keys) {
    console.log(key);
}
//reduce() it executes a reducer function on each element of the array, resulting in a single output value
const customerspentamount = [100, 200, 300, 400];
const totalSpent = customerspentamount.reduce((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);
console.log(totalSpent);
//reduceRight() it applies a function against an accumulator and each value of the array (from right-to-left) to reduce it to a single value
const totalSpentRight = customerspentamount.reduceRight((accumulator, currentValue) => {
    return accumulator + currentValue;
}, 0);
console.log(totalSpentRight);
//includes() it determines whether an array includes a certain value among its entries, returning true or false as appropriate
const includes = fruits.includes("banana");
console.log(includes);
//indexOf() it returns the first index at which a given element can be found in the array, or -1 if it is not present
console.log(fruits);
const indexOf = fruits.indexOf("orange");
console.log(indexOf);
//lastIndexOf() it returns the last index at which a given element can be found in the array, or -1 if it is not present
const lastIndexOf = fruits.lastIndexOf("apple");
console.log(lastIndexOf);
//isArray() it determines whether the passed value is an Array
const isArray = Array.isArray(fruits);
console.log(isArray);
//array.reverse() it reverses the order of the elements of an array in place. (The first array element becomes the last, and the last array element becomes the first.)
const reversed = fruits.reverse();
console.log(reversed);
//toreversed() it returns a new array with the elements in reverse order
const toReversed = fruits.toReversed();
console.log(toReversed);
//sort() it sorts the elements of an array in place and returns the sorted array
const sorted = fruits.sort();
console.log(sorted);
//toSorted() it returns a new array with the elements sorted in ascending order
const toSorted = fruits.toSorted();
console.log(toSorted);
//tolocaleString() it returns a string representing the elements of the array. The elements are converted to strings using their toLocaleString methods and these strings are separated by a locale-specific string (such as a comma “,”)
const mydate = new Date('13 september 2023 12:00:00');
const dateArray = [mydate];
const localeString = dateArray.toLocaleString();
console.log(localeString);
//toString() it returns a string representing the specified array and its elements
const toString = fruits.toString();
console.log(toString);
//array.with()
const num3 = [1,2,3,4,5,6,7,8]
const replace = num3.with(2,"Three");
console.log(replace);