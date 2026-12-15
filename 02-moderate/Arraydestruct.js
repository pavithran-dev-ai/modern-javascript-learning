//Array destructuring is a feature in JavaScript that allows you to unpack values from arrays or properties from objects into distinct variables.
const subjectmark = [90, 80, 70, 60,];
const [maths, science, english, tamil, social] = subjectmark;
console.log(maths); // 90
console.log(science); // 80
//Handling undefined values
const [maths1, science1, english1, tamil1, social1, history = 0] = subjectmark;
console.log(social1); // undefined
console.log(history); // 0
//default values
const [name = "John", age = 30] = [];
console.log(name); // John
//nested arr destructuring
const nestedArr = [1, [2, 3], 4];
const [a, [b, c], d] = nestedArr;
console.log(a); // 1
//destruct on function parameters
function printSubjectMarks([maths, science, english]) {
    console.log(`Maths: ${maths}, Science: ${science}, English: ${english}`);
}
printSubjectMarks(subjectmark); // Maths: 90, Science: 80, English: 70