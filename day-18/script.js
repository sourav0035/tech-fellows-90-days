
// Task 1: Arithmetic
// Prediction: 22, 12, 85, 3.4, 2, 1419857
let a = 17, b = 5;
console.log(a + b, a - b, a * b, a / b, a % b, a ** b);
// Actual: 22, 12, 85, 3.4, 2, 1419857

for (let n = 1; n <= 10; n++) {
    console.log(n, n % 2 === 0 ? "Even" : "Odd");
}
// Actual: Even numbers are divisible by 2.


// Task 2: Increment
// Prediction: 5, 7, 7, 6, 8
let count = 5;
console.log(count++);
console.log(++count);
console.log(count--);
console.log(count++);
console.log(++count);
// Actual: 5, 7, 7, 6, 8. Postfix returns old value; prefix returns new value.


// Task 3: Assignment Operators
// Prediction: 120, 110, 220, 55, 6, 36
let total = 100;
total += 20; console.log(total);
total -= 10; console.log(total);
total *= 2; console.log(total);
total /= 4; console.log(total);
total %= 7; console.log(total);
total **= 2; console.log(total);
// Actual: 120, 110, 220, 55, 6, 36.


// Task 4: Precedence
// Prediction: 14, 20, 3, 512, 25, 4
console.log(2 + 3 * 4);
console.log((2 + 3) * 4);
console.log(10 - 4 - 3);
console.log(2 ** 3 ** 2);
console.log(10 / 2 * 5);
console.log(8 % 3 * 2);
// Actual: 14, 20, 3, 512, 25, 4.


// Task 5: Comparison
// Prediction: true, false, true, false, true, false, false, true, true, false
console.log(5 == "5");
console.log(5 === "5");
console.log(0 == false);
console.log(0 === false);
console.log(null == undefined);
console.log(null === undefined);
console.log(NaN === NaN);
console.log("apple" < "banana");
console.log("10" < "9");
console.log(10 < 9);
// Actual: == converts types; === checks value and type.


// Task 6: Logical Operators and Falsy Values
// Prediction: true, true, false, Guest, 10, 0, none
let age = 20, hasId = true;
console.log(age >= 18 && hasId);
console.log(age < 18 || hasId);
console.log(!hasId);
console.log("" || "Guest");
console.log(0 || 10);
console.log(0 ?? 10);
console.log(null ?? "none");

[false, 0, "", null, undefined, NaN, "0", " ", [], {}]
    .forEach(value => console.log(value, Boolean(value)));
// Actual: false, 0, "", null, undefined and NaN are falsy.


// Task 7: Type Conversion
// Prediction: 0, 42, NaN, 42, 3.14, 1, 0, NaN
console.log(Number(""));
console.log(Number(" 42 "));
console.log(Number("42px"));
console.log(parseInt("42px"));
console.log(parseFloat("3.14abc"));
console.log(Number(true));
console.log(Number(null));
console.log(Number(undefined));

console.log("5" + 3);
console.log("5" - 3);
console.log("5" * "2");
console.log(true + 1);
// Actual: + joins strings; other arithmetic operators convert values to numbers.


// Task 8: Math and Numbers
// Prediction: 5, 4, 5, -4, 9, 9, 7
console.log(Math.round(4.5));
console.log(Math.floor(4.9));
console.log(Math.ceil(4.1));
console.log(Math.trunc(-4.9));
console.log(Math.max(3, 9, 1));
console.log(Math.sqrt(81));
console.log(Math.abs(-7));

for (let i = 1; i <= 5; i++) {
    console.log(Math.floor(Math.random() * 10) + 1);
}
console.log((3.14159).toFixed(2));
console.log(typeof (3.14159).toFixed(2));
// Actual: 5, 4, 5, -4, 9, 9, 7; toFixed returns a string.


// Task 9: Template Literals
// Prediction: Personal details and next year's age will print.
let name = "Sourav", personAge = 21, city = "Valsad";
console.log("My name is " + name + ", I am " + personAge + " years old and I live in " + city + ".");
console.log(`My name is ${name}, I am ${personAge} years old and I live in ${city}.`);
console.log(`Next year I will be ${personAge + 1} years old.`);

let address = `RK Desai College
Valsad
Gujarat`;
console.log(address);
// Actual: Both methods print the same details; template literals support multiple lines.


// Task 10: String Methods
// Prediction: trim removes outside spaces; original string stays unchanged.
const raw = " JavaScript is Fun ";
const text = raw.trim();
console.log(raw.length);            // 19
console.log(text.length);           // 17
console.log(text.slice(0, 10));
console.log(text.slice(-3));
console.log(text.indexOf("is"));
console.log(text.includes("Fun"));
console.log(text.startsWith("Java"));
console.log(text.endsWith("Fun"));
console.log(text.replace("Fun", "Awesome"));
console.log(text.split(" "));
console.log("Ha".repeat(3));
console.log(text);
// Actual: Original text remains "JavaScript is Fun".


// Task 11: Patterns
// Prediction: Asha, 98XXXXXX10, INV-0027
let typedName = " aSHA ";
let fixedName = typedName.trim().toLowerCase();
fixedName = fixedName[0].toUpperCase() + fixedName.slice(1);
console.log(fixedName);

let phone = "9876543210";
console.log(phone.slice(0, 2) + "XXXXXX" + phone.slice(-2));

let invoice = 27;
console.log("INV-" + String(invoice).padStart(4, "0"));
// Actual: Asha, 98XXXXXX10, INV-0027.


// Task 12: Debug Challenge
// Prediction: 15, true, ASHA, Hello asha, 46.68, true and corrected sentence.

// Mistake 1: + joins strings; convert a to Number.
const debugA = "10";
const debugB = 5;
console.log(Number(debugA) + debugB);

// Mistake 2: Use strict equality === instead of ==.
console.log(Number(debugA) === 10);

// Mistake 3: Store the result of toUpperCase().
const userName = " asha ";
const upperName = userName.trim().toUpperCase();
console.log(upperName);

// Mistake 4: trim must be called with parentheses.
console.log("Hello " + userName.trim());

// Mistake 5: toFixed returns a string; convert it to Number.
const percent = 45.678;
console.log(Number(percent.toFixed(2)) + 1);

// Mistake 6: Floating-point precision; compare with tolerance.
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);

// Mistake 7: Use template literals for mixed quotation marks.
console.log(`It's a "test" don't`);

// Actual: 15, true, ASHA, Hello asha, 46.68, true, It's a "test" don't.
