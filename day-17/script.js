
// DAY 17 - INTRODUCTION TO JAVASCRIPT


// Task 1: Hello JavaScript

console.log("Hello, JavaScript!");
console.info("This is an information message.");
console.warn("This is a warning message.");
console.error("This is an error message.");


// Task 2: Script Placement and Defer

console.log(document.querySelector("h1"));

// With defer in the head, the h1 element is printed because
// the HTML is parsed before the script runs.

// Without defer in the head, null is printed because the
// h1 element has not been created yet.

// Just before the closing body tag without defer, the h1
// element is printed because it already exists in the HTML.


// Task 3: let and const

const studentName = "Sourav";
let age = 21;
let isStudent = true;

console.log(studentName);
console.log(age);
console.log(isStudent);

age = 22;
console.log("Updated age: " + age);

// Trying to change a const variable gives an error.
// Error: Uncaught TypeError: Assignment to constant variable.
// studentName = "Rahul";


// Task 4: Undefined

let score;

console.log(score); // undefined

score = 10;
console.log(score); // 10

let mentor = null;

console.log(mentor); // null

// undefined means a variable has been declared but has no value.
// null means an empty value is intentionally assigned.


// Task 5: typeof

let myString = "JavaScript";
let myNumber = 100;
let myBoolean = true;
let myUndefined;
let myNull = null;

console.log(typeof myString);     // string
console.log(typeof myNumber);     // number
console.log(typeof myBoolean);    // boolean
console.log(typeof myUndefined);  // undefined
console.log(typeof myNull);        // object

// The result typeof null is surprising because it returns "object".


// Task 6: Number Quirks

console.log(0.1 + 0.2);          // 0.30000000000000004
console.log(10 / 0);             // Infinity
console.log("abc" * 2);          // NaN
console.log(Number("42"));       // 42
console.log(Number("hello"));    // NaN
console.log(typeof NaN);         // number

// JavaScript floating-point calculations can have small precision errors.
// NaN means Not a Number, but its typeof result is number.


// Task 7: Strings

let doubleQuote = "Hello JavaScript";
let singleQuote = 'Welcome to JavaScript';
let apostrophe = "It's a beautiful day";

console.log(doubleQuote);
console.log(singleQuote);
console.log(apostrophe);

let firstName = "Sourav";
let lastName = "Pandey";

let fullName = firstName + " " + lastName;

console.log(fullName);
console.log(fullName.length); // 13

console.log("5" + 3); // 53
console.log("5" - 3); // 2

// + joins strings, while - converts numeric strings into numbers.


// Task 8: Naming Rules

// Invalid variable names:
// 1stName - Cannot start with a number.
// first-name - Hyphen is not allowed in variable names.
// let - Reserved JavaScript keyword cannot be used as a variable name.

// Valid variable names:

let firstNameValid = "Sourav";
let _count = 10;
let $price = 500;

console.log(firstNameValid);
console.log(_count);
console.log($price);

// JavaScript variable names can start with letters, _ or $.


// Task 9: Prompt

let userAge = prompt("Enter your age:");

console.log(typeof userAge); // string

let convertedAge = Number(userAge);

console.log(typeof convertedAge); // number

let birthYear = 2026 - convertedAge;

console.log("Your birth year is: " + birthYear);

// When Cancel is pressed, prompt returns null.
// Number(null) becomes 0, so the calculated birth year is 2026.
// If the user enters an invalid number, Number() returns NaN.


// Task 10: Debug Challenge

// Mistake 1: Duplicate declaration of let age.
// Error: SyntaxError: Identifier 'age' has already been declared.

const debugStudentName = "Asha";
let debugAge = 20;
debugAge = 25; // Corrected by using the existing let variable.

const city = "Pune";

// Mistake 2: A const variable cannot be reassigned.
// Error: TypeError: Assignment to constant variable.
// city = "Delhi";

let secondCourse = "Node"; // Mistake 3: Variable name cannot start with a number.
// Error: SyntaxError: Invalid or unexpected token.

let debugIsStudent = true; // Mistake 4: JavaScript uses lowercase true.
// Error: ReferenceError: True is not defined.

console.log("Name: " + debugStudentName); // Mistake 5: Corrected nme to debugStudentName.
// Error: ReferenceError: nme is not defined.

console.log("City: " + city); // Mistake 6: JavaScript uses lowercase console.log.
// Error: TypeError: console.Log is not a function.

console.log("Age: " + debugAge);
console.log("Course: " + secondCourse);
console.log("Is Student: " + debugIsStudent);
