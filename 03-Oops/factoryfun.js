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
function Person(name, age, gender){
    const place = "Dharapuram"
    return{
        name,
        age,
        gender,
        introduce: function(){
            return `Hi, I am ${this.name}, I am ${this.age} years old and I am a ${this.gender} and I am from ${place}.`
    },
    place
}
}
const person1 = Person("sudharsan", 22, "Male");
const person2 = Person("mamitha", 30, "Female");
console.log(person1.introduce())