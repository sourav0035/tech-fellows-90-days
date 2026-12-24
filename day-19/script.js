
// DAY 19 - CONDITIONALS


// Task 1: if and else
// Prediction: 17 Minor, 18 Adult, 19 Adult, abc incorrectly Minor.

function checkAge(input) {
    let age = Number(input);

    if (Number.isNaN(age)) {
        console.log("Invalid age");
    } else if (age >= 18) {
        console.log("Adult");
    } else {
        console.log("Minor");
    }
}

[17, 18, 19, "abc"].forEach(checkAge);
// Actual: Minor, Adult, Adult, Invalid age.
// abc becomes NaN, so it must be validated.


// Task 2: else if ladder
// Prediction: 0 Freezing, 15 Cold, 30 Pleasant, 31 Hot.

function checkTemperature(temp) {
    if (temp <= 0) {
        console.log("Freezing");
    } else if (temp <= 15) {
        console.log("Cold");
    } else if (temp <= 30) {
        console.log("Pleasant");
    } else {
        console.log("Hot");
    }
}

[0, 15, 30, 31].forEach(checkTemperature);
// Actual: Freezing, Cold, Pleasant, Hot.
// Checking 30 first makes all temperatures <=30 match Pleasant,
// so the Cold and Freezing conditions become unreachable.


// Task 3: Logical Conditions

// (a) Prediction: Only people aged 18+ with a license can drive.

let drivingCases = [
    { age: 20, hasLicense: true },
    { age: 17, hasLicense: true },
    { age: 20, hasLicense: false },
    { age: 16, hasLicense: false }
];

drivingCases.forEach(person => {
    if (person.age >= 18 && person.hasLicense) {
        console.log("Can drive");
    } else {
        console.log("Cannot drive");
    }
});
// Actual: Can drive, Cannot drive, Cannot drive, Cannot drive.


// (b) Prediction: Free below 5, discounted for students or senior citizens.

let people = [
    { age: 3, student: false },
    { age: 6, student: true },
    { age: 65, student: false },
    { age: 25, student: false },
    { age: 4, student: true },
    { age: 60, student: false }
];

people.forEach(person => {
    if (person.age < 5) {
        console.log("Free ticket");
    } else if (person.student || person.age >= 60) {
        console.log("Discounted ticket");
    } else {
        console.log("Full price");
    }
});
// Actual: Free, Discounted, Discounted, Full price,
// Free, Discounted.


// Task 4: Ranges and Leap Year
// Prediction: 0 false, 1 true, 100 true, 101 false.

[0, 1, 100, 101].forEach(num => {
    console.log(num, num >= 1 && num <= 100);
});
// Actual: false, true, true, false.

// Prediction: 1900 false, 2000 true, 2024 true, 2026 false.

[1900, 2000, 2024, 2026].forEach(year => {
    let leap = (year % 4 === 0 && year % 100 !== 0) ||
               year % 400 === 0;
    console.log(year, leap);
});
// Actual: false, true, true, false.


// Task 5: FizzBuzz
// Prediction: 15 FizzBuzz, 9 Fizz, 10 Buzz, 7.

function fizzBuzz(num) {
    if (num % 3 === 0 && num % 5 === 0) {
        console.log("FizzBuzz");
    } else if (num % 3 === 0) {
        console.log("Fizz");
    } else if (num % 5 === 0) {
        console.log("Buzz");
    } else {
        console.log(num);
    }
}

[15, 9, 10, 7].forEach(fizzBuzz);
// Actual: FizzBuzz, Fizz, Buzz, 7.
// If the both check comes last, 15 prints Fizz instead.


// Task 6: switch

// (a) Prediction: 1 Monday, 2 Tuesday, 3 Wednesday,
// 4 Thursday, 5 Friday, 6-7 Weekend.

let day = Number(6);

switch (day) {
    case 1: console.log("Monday"); break;
    case 2: console.log("Tuesday"); break;
    case 3: console.log("Wednesday"); break;
    case 4: console.log("Thursday"); break;
    case 5: console.log("Friday"); break;
    case 6:
    case 7: console.log("Weekend"); break;
    default: console.log("Invalid day");
}
// Actual: Weekend.


// (b) Prediction: 31-day, 30-day, February 28, invalid month.

let month = Number(2);

switch (month) {
    case 1: case 3: case 5: case 7:
    case 8: case 10: case 12:
        console.log("31 days");
        break;

    case 4: case 6: case 9: case 11:
        console.log("30 days");
        break;

    case 2:
        console.log("28 days");
        break;

    default:
        console.log("Invalid month");
}
// Actual: 28 days.
// Number() converts prompt input because switch uses strict equality.


// Task 7: Ternary
// Prediction: Pass, Even and free delivery.

let marks = 65;
let number = 8;
let totalAmount = 600;

let result1 = marks >= 40 ? "Pass" : "Fail";
let result2 = number % 2 === 0 ? "Even" : "Odd";
let result3 = totalAmount >= 500 ? 0 : 40;

console.log(result1, result2, result3);
// Actual: Pass, Even, 0.

// Same pass condition using if/else.

if (marks >= 40) {
    console.log("Pass");
} else {
    console.log("Fail");
}

// Nested ternary example.

let score = 75;
let grade = score >= 80 ? "A" : score >= 40 ? "Pass" : "Fail";
console.log(grade);

// Actual: Pass. if/else if is easier to read for many conditions.


// Task 8: Input Validation
// Prediction: Cancel/empty and invalid names show errors;
// asha123 is accepted.

function validateUsername(username) {
    let errors = "";

    if (username === null || username.trim() === "") {
        errors += "Username cannot be empty.\n";
    } else {
        if (username.length < 3) {
            errors += "Username must have at least 3 characters.\n";
        }

        if (username.length > 12) {
            errors += "Username cannot exceed 12 characters.\n";
        }

        if (username.includes(" ")) {
            errors += "Username cannot contain spaces.\n";
        }
    }

    if (errors === "") {
        console.log("Welcome, " + username + "!");
    } else {
        console.error(errors);
    }
}

[
    null,
    "",
    "ab",
    "asha sharma",
    "asha123",
    "abcdefghijklm"
].forEach(validateUsername);

// Actual: Only asha123 is accepted.
// Cancel returns null; empty and invalid names show errors.


// Task 9: Truthy and Falsy
// Prediction: 0, "", null and NaN do not run.

let values = [0, "0", "", [], null, NaN, "false", " "];

values.forEach(value => {
    if (value) {
        console.log(value, "runs");
    }
});

// Actual: "0", [], "false" and " " run.
// if(age) is bad when 0 is a valid age because 0 is falsy.
// Use age !== null when checking whether an age was provided.


// Task 10: Debug Challenge
// Prediction: Exactly 18, Teen, 18 or 20, Adult, Wed, Adult.

// Mistake 1: Use === instead of assignment =.
let debugAge = 18;
if (debugAge === 18) {
    console.log("Exactly 18");
}

// Mistake 2: Compare age with 20 as well.
if (debugAge > 12 && debugAge < 20) {
    console.log("Teen");
}

// Mistake 3: Compare both values separately.
if (debugAge === 18 || debugAge === 20) {
    console.log("18 or 20");
}

// Mistake 4: Remove the semicolon after if condition.
if (debugAge >= 18) {
    console.log("Adult");
}

// Mistake 5: Add break to prevent switch fall-through.
const debugDay = 3;

switch (debugDay) {
    case 1:
        console.log("Mon");
        break;
    case 2:
        console.log("Tue");
        break;
    case 3:
        console.log("Wed");
        break;
}

// Mistake 6: Use number 3 instead of string "3".
 // Corrected above: case 3.

// Mistake 7: Add a value after the ternary colon.
const finalResult = debugAge >= 18 ? "Adult" : "Minor";
console.log(finalResult);

// Actual: Exactly 18, Teen, 18 or 20, Adult, Wed, Adult.
