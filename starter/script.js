'use strict';

const Person = function (firstName, birthYear) {
  console.log(this); // Person {} (naam van de prototype)
  this.firstName = firstName;
  this.birthYear = birthYear;
};

const jonas = new Person('Jonas', 1991); // instance of a person
console.log(jonas);
// Person {firstName: 'Jonas', birthYear: 1991}
// birthYear// : // 1991
// firstName// : // "Jonas"

// Wat gebeurd er?
// 1. new Object {} wordt aangemaakt
// 2. Constructor fuctie wordt gecalled
// 3. {} object wordt gelinked met prototype
// 4. Functie wordt AUTOMATISCH gereturned

const mathilda = new Person('mathilda', 1998);
const david = new Person('david', 1994);

console.log(david instanceof Person);

//prototypes
Person.prototype.calcAge = function () {
  console.log(2037 - this.birthYear);
};
mathilda.calcAge();
david.calcAge();

console.log(david.__proto__);
console.log(jonas.__proto__ === Person.prototype);
console.log(Person.prototype.isPrototypeOf(jonas));

Person.prototype.species = 'Homo Sapiens';
console.log(jonas.species, mathilda.species);

console.log(jonas.hasOwnProperty('firstName')); // true leeft in prototype object
console.log(jonas.hasOwnProperty('species')); // false komt van echte prototype

console.log(jonas.__proto__);

//Obect.protoype (top of prototype chain)
console.log(jonas.__proto__.__proto__);

console.dir(Person.prototype.__proto__);

const arr = [3, 5, 6, 7, 6, 6];
console.log(arr.__proto__ === Array.prototype);

Array.prototype.unique = function () {
  return [...new Set(this)];
};

console.log(arr.unique(arr));

