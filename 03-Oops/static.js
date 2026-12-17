//static mtht is an mthd that belongs to the class itself rather than to any specific instance of the class. It can be called without creating an instance of the class. Static methods are often used for utility functions that are related to the class but do not require access to instance-specific data.
class students {
    static greet(){
        console.log("Welcome Students!")
    }
}
//Calling Static Method
students.greet();
//static property
class Employee {
    static company = "Google";
}
console.log(Employee.company);
//Practical example
class Bank {
    static bankname = "SBI";
    static interestRate = 7;
    static displaydetails(){
       console.log("Bankname:",this.bankname);//this static method refer the class bank
       console.log("InterestRate:",this.interestRate + "%");
    }
}
Bank.displaydetails();
//Instances It is an   obj created from a class using the new keyword
class student{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
}
//creating instances
const s1 = new student ("pavithrsn",15);
const s2 = new student ("Mamitha",20);
console.log(s1.name);
console.log(s2.name);