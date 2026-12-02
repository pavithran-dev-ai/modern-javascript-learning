const fruits = new Array();
fruits.push('Apple','orange','Grapes','pineapple','Watermelon');
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[7]);
console.log(fruits.length);
const shiftmethod = fruits.shift()//remove first element of array
console.log(shiftmethod);
const unshiftmethod = fruits.unshift('Red','green','blue','black');//insert new element at the start of an array
console.log(unshiftmethod);
console.log(fruits);
const splicemethod = fruits.splice(1,4,'bmw','honda','Gt','audi');//remove the particular portion the add a new element at the removed portion
console.log(splicemethod)
console.log(fruits)
const splicedmethod = fruits.toSpliced(0,4,'mango','jackfruit','waterapple','plums');
console.log(splicedmethod)
console.log(fruits);
//merge different array
const myarray1 = ['one','two','three']
const myarray2 = ['four','five','six']
const myarray3 = ['seven','eight','nine']
const merging = myarray1.concat(myarray2,myarray3);
console.log(merging);
//spread operator
const spreadopr = [...myarray1,...myarray2,...myarray3,]
console.log(spreadopr);