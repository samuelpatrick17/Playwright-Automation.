//object is the collection of of properties 
const Person = require('./basics1')
let person = {
    firstName : "Ruthu",
    lastName  : "David",
    age       : 24,
    fullnam  : function()
    {
        console.log(this.firstName+this.lastName);
    }
}
console.log(person.fullnam());

console.log(person.lastName);
console.log(person['lastName']);
person.gender = "Male"
console.log(person);
delete person.gender;

person.firstName = "Jonna";
console.log(person.firstName);

console.log('gender' in person);

//to print the value of  the javascript object
for(let keys in person)
{
   console.log(person[keys])
}

let person3 = new Person("fish","lion")
console.log(person3.fullName());




