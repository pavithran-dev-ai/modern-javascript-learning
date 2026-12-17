//A prototype is an obj whichanother obj can inherit the properties and methods
//Simple Example
const person = {
    name :"pavithran",
    greet:function(){
        console.log("Hello!")
    }
}
person.greet();
console.log(person.toString());//It comes from the object.prototype,part of js prototypechain
//prt using constructor fun
function Student(name,age){
    this.name = name;
    this.age = age;
}
Student.prototype.display = function(){
    console.log(this.name,this.age);
};
const s1 = new Student("Pavithran",15);
const s2 = new Student("Mamitha",20);
s1.display();
s2.display();
//Student is constructor fun,prototype is obj,display() is a method defined on the prototype,new create a object linked to student.prototype,so s1 and s2 can access display() method
//Practical Examples
const animal = {
    eat(){
        console.log("Eating...")
    }
}
const dog = Object.create(animal);//dog is an obj created from animal obj,so dog can access eat
dog.bark = function(){
    console.log("Barking...")
}
dog.eat(); // Accessing method from prototype
dog.bark(); // Accessing method defined directly on the object