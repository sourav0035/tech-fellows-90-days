
// Task 1: Create an object
// Prediction: Prints student properties, object and its type.
const student = {
    name: "Sourav",
    age: 21,
    city: "Valsad",
    isStudent: true,
    skills: ["HTML", "CSS", "JavaScript"],
    address: { city: "Valsad", pincode: 396001 }
};

console.log(student.name);
console.log(student.age);
console.log(student.city);
console.log(student.isStudent);
console.log(student.skills);
console.log(student.address);
console.log(student);
console.log(typeof student);

// Task 2: Bracket notation
// Prediction: Brackets access dynamic keys; student.key is undefined.
console.log(student["name"]);
const key = "age";
console.log(student[key]);
console.log(student.key);

student["favourite color"] = "Blue";
console.log(student["favourite color"]);
console.log(student.email);

// Task 3: Add, change and delete
// Prediction: Email is added, age changes and city is deleted.
student.email = "sourav@example.com";
console.log(student);

student.age = 22;
console.log(student);

delete student.city;
console.log(student);

console.log("email" in student);
console.log(Object.hasOwn(student, "city"));

// Error: Assignment to constant variable.
// student = {};

// Task 4: Nested data and optional chaining
// Prediction: Prints city and skill; missing job gives undefined.
console.log(student.address.city);
console.log(student.skills[1]);

// Error: Cannot read properties of undefined (reading 'title')
// console.log(student.job.title);

console.log(student.job?.title);
console.log(student.job?.title ?? "Unknown");

// Task 5: Keys, values and entries
// Prediction: Prints keys, values, entries and property count.
const product = {
    name: "Laptop",
    price: 55000,
    stock: 12,
    category: "Electronics"
};

console.log(Object.keys(product));
console.log(Object.values(product));
console.log(Object.entries(product));
console.log("Count:", Object.keys(product).length);

for (let key in product) {
    console.log(key, product[key]);
}

let details = [];
for (const [key, value] of Object.entries(product)) {
    details.push(`${key}: ${value}`);
}
console.log(details.join(" | "));

// Task 6: Array of objects
// Prediction: Finds highest marks, adds and removes students.
const students = [
    { name: "Asha", marks: 85 },
    { name: "Ravi", marks: 90 },
    { name: "Neha", marks: 78 },
    { name: "Amit", marks: 95 }
];

for (const s of students) console.log(s.name);

let highest = students[0];
for (const s of students) {
    if (s.marks > highest.marks) highest = s;
}
console.log("Highest:", highest);

students.push({ name: "Kiran", marks: 88 });
console.table(students);

let index = students.findIndex(s => s.name === "Neha");
if (index !== -1) students.splice(index, 1);
console.table(students);

// Task 7: Sorting objects
// Prediction: Copy is sorted; original order remains unchanged.
const byMarks = [...students].sort((a, b) => b.marks - a.marks);
console.table(byMarks);

const byName = [...students].sort((a, b) => a.name.localeCompare(b.name));
console.table(byName);

console.table(students);

// Task 8: Copying and merging
// Prediction: b changes a; spread makes a shallow copy.
const a = { x: 1 };
const b = a;
b.x = 2;
console.log(a);

const copyA = { ...a };
copyA.x = 5;
console.log(a, copyA);

const defaults = { theme: "light", fontSize: 16 };
const settings = { ...defaults, theme: "dark" };
console.log(settings);

const olderStudent = { ...student, age: student.age + 1 };
console.log(olderStudent);

const copy = { ...student };
copy.address.city = "Surat";
console.log(student.address.city); // Original also changes.

const deepCopy = structuredClone(student);
deepCopy.address.city = "Mumbai";
console.log(student.address.city, deepCopy.address.city);

// Task 9: JSON
// Prediction: Object converts to JSON and back; undefined is omitted.
const json = JSON.stringify(student);
console.log(json);
console.log(JSON.stringify(student, null, 2));

const parsed = JSON.parse(json);
console.log(parsed.name);

// Error: Expected property name or '}' in JSON at position 1
// JSON keys and string values must use double quotes.
// JSON.parse("{'a': 1}");

student.extra = undefined;
console.log(JSON.stringify(student));

// Task 10: Word counter
// Prediction: apple=3, banana=2, mango=1.
const sentence = "apple banana apple mango banana apple";
const words = sentence.split(" ");
const counts = {};

for (const word of words) {
    counts[word] = (counts[word] || 0) + 1;
}
console.log(counts);

let mostFrequent = "";
for (const word in counts) {
    if (!mostFrequent || counts[word] > counts[mostFrequent]) {
        mostFrequent = word;
    }
}
console.log("Most frequent:", mostFrequent);

// Task 11: Debug challenge
// 1. Use comma instead of semicolon after age.
// 2. name is a property, not a function.
// 3. JavaScript property names are case-sensitive.
// 4. Use key inside brackets for a variable property.
// 5. Use optional chaining for missing job.
// 6. Use spread to make a separate object copy.
// 7. Objects cannot be compared by matching their contents with ==.

const debugStudent = {
    name: "Asha",
    age: 20,
    skills: ["HTML", "CSS"],
    address: { city: "Pune" }
};

console.log(debugStudent.name);
console.log(debugStudent.age);

const cityKey = "city";
console.log(debugStudent.address[cityKey]);
console.log(debugStudent.job?.title);

const debugCopy = { ...debugStudent };
debugCopy.name = "Ravi";
console.log(debugStudent.name, debugCopy.name);

if (debugStudent.name === "Asha") {
    console.log("Same name");
}
