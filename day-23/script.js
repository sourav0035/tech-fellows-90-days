
// Task 1: Function declarations
// Prediction: Prints square, even/odd and greeting results.
function square(n) {
    return n * n;
}
function isEven(n) {
    return n % 2 === 0;
}
function greetMessage(name) {
    return "Hello " + name;
}
console.log(square(2), square(4), square(5));
console.log(isEven(2), isEven(5), isEven(10));
console.log(greetMessage("Sourav"), greetMessage("Asha"), greetMessage("Ravi"));

// Task 2: Return vs console.log
// Prediction: addPrint returns undefined; addReturn returns 5.
function addPrint(a, b) {
    console.log(a + b);
}
function addReturn(a, b) {
    return a + b;
}
const x = addPrint(2, 3);
console.log(x);
console.log(addReturn(2, 3) * 10);
// Difference: console.log displays a value; return sends it back to the caller.

// Task 3: Parameters
// Prediction: Default name is Guest; sum=10 and average=2.5.
function greetDefault(name = "Guest") {
    return "Hello " + name;
}
console.log(greetDefault());
console.log(greetDefault("Sourav"));
console.log(greetDefault("Asha", "Patel"));

function sum(...numbers) {
    return numbers.reduce((total, n) => total + n, 0);
}
function average(...numbers) {
    return numbers.length ? sum(...numbers) / numbers.length : 0;
}
console.log(sum(1, 2, 3, 4));
console.log(average(1, 2, 3, 4));
console.log(average());

// Task 4: Function expressions and arrow functions
// Prediction: All functions return their calculated values or objects.
const squareExpression = function(n) {
    return n * n;
};
const squareArrow = n => n * n;
const double = n => n * 2;
const isAdult = age => age >= 18;
const fullName = (first, last) => first + " " + last;
const makeUser = (name, age) => ({ name: name, age: age });

console.log(squareExpression(5), squareArrow(6));
console.log(double(4), isAdult(20));
console.log(fullName("Sourav", "Pandey"));
console.log(makeUser("Asha", 20));

const makeUserWrong = name => { name: name };
console.log(makeUserWrong("Asha"));
// Without parentheses, the braces are treated as a function body, so it returns undefined.

// Task 5: Scope
// Prediction: Global is accessible; let is block-scoped; var is not.
let globalValue = "Global";

function scopeTest() {
    let localValue = "Local";
    console.log(globalValue, localValue);
}
scopeTest();

if (true) {
    let blockValue = "Let value";
    var varValue = "Var value";
}
try {
    console.log(blockValue);
} catch (error) {
    console.log(error.message);
}
// Error: blockValue is not defined.

console.log(varValue);

let message = "Global message";
function shadowTest() {
    let message = "Local message";
    console.log(message);
}
shadowTest();
console.log(message);
// Local variable shadows the global variable inside the function.

// Task 6: Hoisting
// Prediction: Function declaration works; const arrow and var function calls fail.
hoistedFunction();
function hoistedFunction() {
    console.log("Function declaration works");
}

try {
    arrowFunction();
} catch (error) {
    console.log(error.message);
}
const arrowFunction = () => console.log("Arrow function");
// Error: Cannot access 'arrowFunction' before initialization.

try {
    f();
} catch (error) {
    console.log(error.message);
}
var f = function() {
    console.log("Function expression");
};
// Error: f is not a function because its value is undefined before assignment.

// Task 7: Small utility functions
// Prediction: Functions return grades, totals, palindrome, prime,
// factorial, capitalized text and FizzBuzz results.

function getGrade(percentage) {
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
}
console.log(getGrade(89.99), getGrade(95), getGrade(50));
console.assert(getGrade(95) === "A");
console.assert(getGrade(89.99) === "B");

function calculateTotal(marksArray) {
    let total = 0;
    for (let mark of marksArray) total += mark;
    return total;
}
console.log(calculateTotal([10, 20, 30]), calculateTotal([5, 5]), calculateTotal([]));
console.assert(calculateTotal([10, 20]) === 30);
console.assert(calculateTotal([]) === 0);

function isPalindrome(text) {
    text = text.toLowerCase();
    return text === text.split("").reverse().join("");
}
console.log(isPalindrome("Madam"), isPalindrome("Hello"), isPalindrome("Level"));
console.assert(isPalindrome("madam") === true);
console.assert(isPalindrome("hello") === false);

function isPrime(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}
console.log(isPrime(1), isPrime(17), isPrime(18));
console.assert(isPrime(1) === false);
console.assert(isPrime(17) === true);

function factorial(n) {
    if (n < 0 || !Number.isInteger(n)) return NaN;
    let result = 1;
    for (let i = 1; i <= n; i++) result *= i;
    return result;
}
console.log(factorial(0), factorial(5), factorial(3));
console.assert(factorial(0) === 1);
console.assert(factorial(5) === 120);

function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1).toLowerCase();
}
console.log(capitalize("hello"), capitalize("JAVA"), capitalize("sourav"));
console.assert(capitalize("hello") === "Hello");
console.assert(capitalize("JAVA") === "Java");

function fizzBuzz(n) {
    if (n % 15 === 0) return "FizzBuzz";
    if (n % 3 === 0) return "Fizz";
    if (n % 5 === 0) return "Buzz";
    return String(n);
}
console.log(fizzBuzz(3), fizzBuzz(5), fizzBuzz(15));
console.assert(fizzBuzz(3) === "Fizz");
console.assert(fizzBuzz(15) === "FizzBuzz");

// Task 8: Callbacks and array methods
// Prediction: Map adds 5 (maximum 100); filter keeps marks >= 40.
const marks = [72, 45, 88, 91, 33, 67];

marks.forEach((mark, index) => console.log(index, mark));

const addedMarks = marks.map(mark => Math.min(mark + 5, 100));
const passedMarks = marks.filter(mark => mark >= 40);
console.log(addedMarks, passedMarks);
console.log(marks.find(mark => mark > 80));
console.log(marks.findIndex(mark => mark > 80));
console.log(marks.some(mark => mark < 35));
console.log(marks.every(mark => mark >= 35));

const totalMarks = marks.reduce((total, mark) => total + mark, 0);
const highestMark = marks.reduce((high, mark) => Math.max(high, mark));
console.log(totalMarks, highestMark);

// Loop comparison: Day 20/21 used loops to calculate sum and highest.
let loopSum = 0, loopHighest = marks[0];
for (let mark of marks) {
    loopSum += mark;
    if (mark > loopHighest) loopHighest = mark;
}
console.log("Loop:", loopSum, loopHighest);
console.log("Reduce:", totalMarks, highestMark);

// Task 9: Array methods with objects
// Prediction: Finds names, passed students, average and sorted copy.
const students = [
    { name: "Asha", marks: 85 },
    { name: "Ravi", marks: 45 },
    { name: "Neha", marks: 78 },
    { name: "Amit", marks: 92 },
    { name: "Kiran", marks: 35 }
];

console.log(students.map(s => s.name));

console.log(
    students.filter(s => s.marks >= 50).map(s => s.name).join(", ")
);

console.log(students.find(s => s.name === "Neha"));

const averageMarks = students.reduce((total, s) => total + s.marks, 0) / students.length;
console.log("Average:", averageMarks);

const sortedStudents = [...students].sort((a, b) => b.marks - a.marks);
console.table(sortedStudents);
console.table(students);

// Task 10: Functions as values
// Prediction: applyTwice doubles twice or squares twice.
function applyTwice(fn, value) {
    return fn(fn(value));
}
console.log(applyTwice(double, 3));
console.log(applyTwice(squareArrow, 2));

function repeat(times, action) {
    for (let i = 1; i <= times; i++) action(i);
}
repeat(3, i => console.log("Round " + i));

// Task 11: Debug challenge
// 1. Add return to return the sum.
// 2. Add return inside the arrow function.
// 3. Parentheses return the object instead of a block.
// 4. Use name instead of nam.
// 5. Call greet instead of printing the function.
// 6. Move count outside so it remembers previous calls.
// 7. let is block-scoped, so print secret inside the block.

function add(a, b) {
    return a + b;
}
console.log(add(2, 3));

const debugDouble = n => n * 2;
console.log(debugDouble(4));

const debugMakeUser = name => ({ name: name });
console.log(debugMakeUser("Asha"));

function debugGreet(name = "Guest") {
    return "Hello " + name;
}
console.log(debugGreet());

let count = 0;
function counter() {
    count++;
    return count;
}
console.log(counter(), counter());

if (true) {
    let secret = 42;
    console.log(secret);
}
