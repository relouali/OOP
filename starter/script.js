'use strict';

const Person = function (firstName, birthYear) {
  console.log(this); // Person {} (naam van de prototype)
  this.firstName = firstName;
  this.birthYear = birthYear;
};

const jonas = new Person('Jonas', 1991);
console.log(jonas); // Person {firstName: 'Jonas', birthYear: 1991}
// birthYear// : // 1991
// firstName// : // "Jonas"


// Wat gebeurd er?
// 1. new Object {} wordt aangemaakt
// 2. Constructor fuctie wordt gecalled
// 3. {} object wordt gelinked met prototype
// 4. Functie wordt AUTOMATISCH gereturned
