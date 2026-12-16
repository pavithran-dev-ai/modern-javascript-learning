//class
class Person {
    //special method called constructor is used to initialize the object
    constructor(name, age, gender) {
        this._name = name;
        this._age = age;
        this.gender = gender;
    } 
    //class fields (local variables)
    org = "Dharapuram";
    //modify the field using getter and setter
    get age() {
        return this._age;
    }
    set age(value) {
        if (value < 0) {
            throw new Error("Age cannot be negative");
        }
        this._age = value;
    }
    introduce() {
        return `Hi, I am ${this._name}, I am ${this.age} years old and I am a ${this.gender}. I work at ${this.org}.`;
    }
}
const person1 = new Person("sudharsan", 22, "Male");
console.log(person1.age);
console.log(person1.introduce());
person1.age = -2; // Using setter to modify age
console.log(person1.age); // Using getter to access age