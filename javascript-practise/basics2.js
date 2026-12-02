// Inheritanc is the main pillar in object oriented programming
// one class inherit the properties,methods of another class
// The class which inherits the proprties of other is known as sub class(child class)
// The class whose properties are inherited is known as superclass
const Person = require('./basics1');

class Pet extends Person
{
    // get location()
    // {
    //     return "bluecross"
    // }

    constructor(firstName,lastName)
    {
        //call parentclass constructor
        super(firstName,lastName)

    }

}
let pet = new Pet("pam","mam");
pet.fullName()
console.log(pet.location);


