// class Car {
//     constructor(name, brand){
//         this.name = name;
//         this.brand = brand
//     }

//     details(){
//         console.log(`hello the name of this car is ${this.name} and the brand is ${this.brand}`)
//     }
// }


// const car1 = new Car('toyota','Toyota Brand')

// car1.details()


// inheritance

class Animal{
    constructor(name){
      this.name = name;
    }

    speak(){
        console.log(`${this.name} speaking ...`)
    }
}

class Cat extends Animal{
    constructor(name){
        super(name)
    }

    behaviorOfCat(){
        console.log(`${this.name} do Meow...`)
    }
}

const cat = new Cat('Cat')
// cat.speak()
// cat.behaviorOfCat()

class Dog extends Animal{
    constructor(name){
        super(name)
    }

    behaviourOfDog(){
        console.log(`${this.name} do bark`)
    }
}
const dog = new Dog('Dog')
// dog.speak();
// dog.behaviourOfDog();


// abstraction
// Abstraction can be defined as the concept of hiding the inner complex workings of an object and exposing only the essential features to the user.
class B {
    #balance;
    constructor(balance){
        this.#balance = balance;
    }

    deposit(amount){
        this.#balance += amount;
        console.log(`$${amount} deposited`)

    }

    getBalance(){
        console.log(`your balance is $${this.#balance}`)
    }
}


const b1 = new B(450);
// b1.deposit(350)
// b1.getBalance()


// Encapsulation
//Encapsulation is a fundamental concept in object-oriented programming that refers to the practice of hiding the internal details of an object and exposing only the necessary information to the outside world.

class BankAccount{
    #accountNumber;
    #accountHolderName;
    #balance;
    constructor(accountNumber,accountHolderName,balance){
        this.#accountNumber = accountNumber;
        this.#accountHolderName = accountHolderName;
        this.#balance = balance;
    };

    getAccountDetails(){
        console.log(`account number ${this.#accountNumber}`)
        console.log(`account holder name ${this.#accountHolderName}`);
        console.log(`balance ${this.#balance}`)
    };

    deposit(amount){
        this.#balance +=amount;
        this.getAccountDetails();
    };

    withdraw(amount){
        if(this.#balance>=amount){
            this.#balance -=amount;
            this.getAccountDetails();

        }else{
            console.log('Insufficient balance!')
        }
    }
}

const bankAccount1 = new BankAccount(1,'Labib',200);
//bankAccount1.getAccountDetails();
//bankAccount1.deposit(200);
//bankAccount1.withdraw(100);



// Polymorphism

// Polymorphism is one of the 4 pillars of object-oriented programming languages where poly means many and morphism means transforming one form into another. Polymorphism means the same function with different signatures is called many times. It allows methods to do different things based on the object it is acting upon.

// In JavaScript, polymorphism works in two primary ways:

// Method Overriding: A child class overrides a method of its parent class.
// Method Overloading (simulated): A function behaves differently based on the number or type of its arguments.

// method overriding

class Animal1 {
    speak(){
        console.log('Animal make a sound!')
    }
}


class Cat1 extends Animal1{
    speak(){
        console.log('Cat meow!')
    }
}

class Dog1 extends Animal1{
    speak(){
        console.log('Dog barks!')
    }

}

const cat1 = new Cat1();
//cat1.speak();

const dog1 = new Dog1();
//dog1.speak();


// method overloading

// JavaScript does not natively support method overloading, where multiple methods with the same name but different arguments exist in the same scope. However, method overloading can be simulated by checking the number or type of arguments passed to a function, and executing different logic based on them.

class Calculator{
    add(a,b){
        if(b===undefined){
            return a + a;
        }
        return a + b;
    }
}

const cal1 = new Calculator()
// console.log(cal1.add(2))
// console.log(cal1.add(1,2))


// getter and setter, static, toString overriding
class Student{
    // static accessed by class only
    static className = 'Student';

    // protected or private
    #name
    #email
    constructor(name,email){
        this.#name = name;
        this.#email = email;
    };


    get name (){
        return this.#name;
    }
    set name (value){
        this.#name = value;
        console.log('name upadated')
    }

    get email(){
        return this.#email;
    }

    set email (value){
         this.#email = value;
         console.log('email updated')
    }

    // static method accessed by class only
    static Greeting(){
        console.log('static method called')
    }

}

const s1 = new Student('Habib','habib@gmail.com')
s1.name = 'Lamim'
console.log(s1.name)
s1.email = 'lamim@gmail.com'
console.log(s1.email);

// static method called by class
Student.Greeting()
console.log('class name',Student.className)