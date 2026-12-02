module.exports  =class Person
{
    age = 24
//    location = "canada"
   get location()
   {
    return "canada"
   }

// constructor is a method which execute by default when u create the object of the class
   constructor(firstName,lastName)
   {
        this.firstName = firstName;
        this.lastName = lastName;

   }

   fullName()
   {
    console.log(this.firstName+" "+this.lastName)
   }


}
 
// let person = new Person("sam","ben");
// let person1 = new Person("cat","dog")
// console.log(person.age);
// console.log(person.location);
// console.log(person.fullName());
// console.log(person1.fullName());

   