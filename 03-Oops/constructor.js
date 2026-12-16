//Jacascript Constructor
//A constructor helps to create multiple obj with the same structube but different values
 function createperson(name, age, gender){
    let obj = {}
    obj.name = name
    obj.age = age
    obj.gender = gender
    obj.introduce = function(){
        return `Hi, I am ${obj.name}, I am ${obj.age} years old and I am a ${obj.gender}.`
    }
    return obj
 }
 const created = createperson("Pavithran", 22, "Male")
 const created2 = createperson("John", 30, "Male")
 console.log(created.introduce())
 console.log(created2.introduce())
 //use constructor function to create multiple objects with the same structure but different values
    function Person(name, age, gender){
        this.name = name
        this.age = age
        this.gender = gender
        this.introduce = function(){
            return `Hi, I am ${this.name}, I am ${this.age} years old and I am a ${this.gender}.`
    }
}
const person1 = new Person("sudharsan", 22, "Male")
const person2 = new Person("mamitha", 30, "Female")
console.log(person1.introduce())
console.log(person2.introduce())