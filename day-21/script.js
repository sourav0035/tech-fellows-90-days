
// Task 1: Create and access
// Prediction: Prints array items, length 5, true and object.
const fruits = ["apple", "banana", "mango", "orange", "grape"];
console.log(fruits[0]);
console.log(fruits[fruits.length - 1]);
console.log(fruits.at(-1));
console.log(fruits[10]);
console.log(fruits.length);
console.log(Array.isArray(fruits));
console.log(typeof fruits);

// Task 2: Add and remove
// Prediction: push/unshift return length; pop/shift return removed items.
fruits[1] = "kiwi";
console.log(fruits);

console.log("Push:", fruits.push("pineapple"), fruits);
console.log("Pop:", fruits.pop(), fruits);
console.log("Unshift:", fruits.unshift("papaya"), fruits);
console.log("Shift:", fruits.shift(), fruits);

// Task 3: Slice and splice
// Prediction: slice does not change original; splice changes original.
let numbers = [10, 20, 30, 40, 50];
console.log(numbers.slice(1, 4));
console.log(numbers.slice(-2));
console.log(numbers.slice());

console.log(numbers.splice(2, 1), numbers);
console.log(numbers.splice(1, 0, 99), numbers);
console.log(numbers.splice(0, 2, "a", "b"), numbers);

// Task 4: Searching
// Prediction: Existing name is found; missing name is added only once.
let names = ["Sourav", "Rahul", "Amit"];
console.log(names.indexOf("Rahul"));
console.log(names.includes("Priya"));

function addName(name) {
    if (!names.includes(name)) names.push(name);
}
addName("Priya");
addName("Priya");
console.log(names);

// Task 5: Reference trap
// Prediction: Changing b changes a, but changing copies does not.
const a = [1, 2, 3];
const b = a;
b.push(4);
console.log(a);

const copy1 = [...a];
const copy2 = a.slice();
copy1.push(5);
copy2.push(6);
console.log(a, copy1, copy2);

const array1 = [1, 2];
const array2 = [1, 2];
const areEqual = array1.length === array2.length && array1.every((value, index) => value === array2[index]);
console.log(areEqual); // true: arrays have the same values
console.log(a === b); // true: same reference

// Task 6: Join, split and concat
// Prediction: Splits and joins strings; reverses word order.
let colors = "red,green,blue".split(",");
console.log(colors);
console.log(colors.join(" - "));

let arr1 = [1, 2], arr2 = [3, 4];
console.log(arr1.concat(arr2));
console.log([...arr1, ...arr2]);

let sentence = "I love JavaScript";
console.log(sentence.split(" ").reverse().join(" "));

// Task 7: Sorting
// Prediction: Default sort gives string order; numeric sort gives correct order.
let values = [10, 9, 1, 100];
console.log(values.sort());

console.log(values.sort((a, b) => a - b));
console.log(values.sort((a, b) => b - a));

let words = ["banana", "apple", "Cherry"];
console.log(words.sort());
// Default sorting uses Unicode order; uppercase comes before lowercase.

// Task 8: Loops with arrays
// Prediction: Sum 396, average 66, highest 91, lowest 33, passed 5.
const marks = [72, 45, 88, 91, 33, 67];
let sum = 0, highest = marks[0], lowest = marks[0], passed = [];

for (let i = 0; i < marks.length; i++) {
    sum += marks[i];
    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
    if (marks[i] >= 40) passed.push(marks[i]);
    console.log(i, marks[i]);
}
console.log("Sum:", sum);
console.log("Average:", sum / marks.length);
console.log("Highest:", highest);
console.log("Lowest:", lowest);
console.log("Passed:", passed.length, passed);

for (let mark of marks) console.log(mark);

// Task 9: 2D array
// Prediction: Prints student totals, subject averages and highest mark.
const scores = [[80, 90, 70], [60, 75, 85], [95, 88, 92]];

let columnTotals = [0, 0, 0];
let maxMark = scores[0][0], maxRow = 0, maxCol = 0;

for (let i = 0; i < scores.length; i++) {
    let total = 0;
    console.log("Student:", scores[i]);

    for (let j = 0; j < scores[i].length; j++) {
        total += scores[i][j];
        columnTotals[j] += scores[i][j];

        if (scores[i][j] > maxMark) {
            maxMark = scores[i][j];
            maxRow = i;
            maxCol = j;
        }
    }
    console.log("Total:", total);
}

for (let j = 0; j < 3; j++) {
    console.log("Subject average:", columnTotals[j] / 3);
}
console.log("Highest:", maxMark, "Row:", maxRow, "Column:", maxCol);

// Task 10: Destructuring and swap
// Prediction: first=1, second=2, rest=[3,4,5]; values swap.
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log(first, second, rest);

let x = 10, y = 20;
[x, y] = [y, x];
console.log(x, y);

// Task 11: Debug challenge
// 1. length is a property, not a function.
// 2. Index 4 is undefined because valid indexes are 0-3.
// 3. sort() sorts as strings without a numeric comparator.
// 4. copy = nums shares the same array reference.
// 5. splice(1) removes all items from index 1.
// 6. Use a separate copy to avoid changing the original.
// 7. Loop condition must be complete.

const nums = [10, 9, 1, 100];
console.log(nums.length);
console.log(nums[4]);

const sorted = [...nums].sort((a, b) => a - b);
console.log(sorted);

const copy = [...nums];
copy.push(200);
console.log(copy);

const removed = nums.splice(1, 1);
console.log(removed, nums);

for (let i = 0; i < nums.length; i++) {
    console.log(nums[i]);
}
