
// Task 1: For loop
// Prediction: Prints 1-10, 10-1, even numbers and multiples of 5.
for (let i = 1; i <= 10; i++) console.log(i);
for (let i = 10; i >= 1; i--) console.log(i);
for (let i = 2; i <= 20; i += 2) console.log(i);
for (let i = 5; i <= 50; i += 5) console.log(i);

// Task 2: Sum, average and factorial
// Prediction: 5050, 2550, 5.5 and 120.
let sum = 0, evenSum = 0;
for (let i = 1; i <= 100; i++) {
    sum += i;
    if (i % 2 === 0) evenSum += i;
}
let average = 0;
for (let i = 1; i <= 10; i++) average += i;
average /= 10;

let factorial = 1;
for (let i = 5; i >= 1; i--) factorial *= i;

console.log(sum, evenSum, average, factorial);

// Task 3: While loop
// Prediction: Prints powers of 2 up to 512 and counts 10 values.
let n = 1, count = 0;
while (n <= 1000) {
    console.log(n);
    n *= 2;
    count++;
}
console.log("Count:", count);

let num = 98765, digits = 0;
while (num > 0) {
    digits++;
    num = Math.floor(num / 10);
}
console.log("Digits:", digits);

// Task 4: Do while menu
// Prediction: Menu repeats until option 3 or Cancel.
let choice;
do {
    let input = prompt("1 = Hello\n2 = Random number\n3 = Exit");
    if (input === null) break;
    choice = Number(input);

    switch (choice) {
        case 1: console.log("Hello!"); break;
        case 2: console.log(Math.floor(Math.random() * 100) + 1); break;
        case 3: console.log("Exit"); break;
        default: console.log("Invalid option");
    }
} while (choice !== 3);

// Task 5: Break and continue
// Prediction: Skips multiples of 3; first common multiple is 63.
for (let i = 1; i <= 20; i++) {
    if (i % 3 === 0) continue;
    console.log(i);
}
for (let i = 1; i <= 100; i++) {
    if (i % 7 === 0 && i % 9 === 0) {
        console.log("First number:", i);
        break;
    }
}

// Task 6: Nested loops
// Prediction: Prints a 5x5 grid, triangle, inverted triangle and pyramid.
for (let i = 1; i <= 5; i++) {
    let line = "";
    for (let j = 1; j <= 5; j++) {
        line += String(i * j).padStart(4, " ");
    }
    console.log(line);
}

for (let i = 1; i <= 5; i++) {
    let line = "";
    for (let j = 1; j <= i; j++) line += "*";
    console.log(line);
}

for (let i = 5; i >= 1; i--) {
    let line = "";
    for (let j = 1; j <= i; j++) line += "*";
    console.log(line);
}

for (let i = 1; i <= 5; i++) {
    let line = "";
    for (let j = 1; j <= 5 - i; j++) line += " ";
    for (let j = 1; j <= 2 * i - 1; j++) line += "*";
    console.log(line);
}

// Task 7: Loops with strings
// Prediction: Reverses string, counts 3 vowels and checks palindromes.
let word = "JavaScript", reverse = "";
for (let i = word.length - 1; i >= 0; i--) reverse += word[i];
console.log("Reverse:", reverse);

let text = "Hello World", vowels = 0;
for (let char of text.toLowerCase()) {
    if ("aeiou".includes(char)) vowels++;
}
console.log("Vowels:", vowels);

for (let word of ["madam", "level", "hello", "Madam"]) {
    let lower = word.toLowerCase(), rev = "";
    for (let i = lower.length - 1; i >= 0; i--) rev += lower[i];
    console.log(word, lower === rev);
}

// Task 8: Validation loop
// Prediction: Repeats until valid input or Cancel; counts invalid attempts.
let invalid = 0;
while (true) {
    let input = prompt("Enter a number from 1 to 10:");
    if (input === null) break;

    if (input.trim() === "") {
        console.log("Empty input");
        invalid++;
    } else if (isNaN(Number(input))) {
        console.log("Not a number");
        invalid++;
    } else if (Number(input) < 1 || Number(input) > 10) {
        console.log("Out of range");
        invalid++;
    } else {
        console.log("Valid number:", Number(input));
        break;
    }
}
console.log("Invalid attempts:", invalid);

// Task 9: Digits and primes
// Prediction: Digit sum = 17, reverse = 54321.
let value = 4823, digitSum = 0;
while (value > 0) {
    digitSum += value % 10;
    value = Math.floor(value / 10);
}
console.log("Digit sum:", digitSum);

let original = 12345, reversed = 0;
while (original > 0) {
    reversed = reversed * 10 + original % 10;
    original = Math.floor(original / 10);
}
console.log("Reverse:", reversed);

for (let number of [17, 18, 29, 1]) {
    let prime = number > 1;
    for (let i = 2; i <= Math.sqrt(number); i++) {
        if (number % i === 0) {
            prime = false;
            break;
        }
    }
    console.log(number, prime ? "Prime" : "Not prime");
}

// Task 10: Debug challenge
// Original debug code is incomplete in the question.
// Add the corrected solution after sharing the remaining code.
