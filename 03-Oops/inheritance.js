//parent class
class Learners {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
    bio(){
        return `Hi, I am ${this.name}, I am ${this.age} years old.`;
    }
}
//child class/derived class
class schoolstudent extends Learners {
    constructor(name, age, standard) {
        super(name, age);
        this.std = standard;
    }
    //overriding a parentmethod is called Polymorphism
    bio(){
        //calling parent method
        console.log("Calling:",super.bio())
        return `Overriding Parent Method`
    }
    //studentBio(){
       // return `Hello I am ${this.name} Then My Age is ${this.age} and  I am studying ${this.std} Standard.`;}
}
const schoolstud1 =new schoolstudent("Pavithran",15,"10th")
console.log(schoolstud1.bio());
//collegestudent class
class collegestudent extends Learners {
    constructor(name,age,Degree){
        super(name,age);
        this.deg = Degree;
    }
    Collegestudentintro(){
         return `Hello Sir I'am ${this.name} Then my Age is ${this.age} and My Branch is ${this.deg} Thankyou.`;
    }
}
const collegestud = new collegestudent("Mamitha",20,"BE.CSE")
console.log(collegestud.Collegestudentintro());