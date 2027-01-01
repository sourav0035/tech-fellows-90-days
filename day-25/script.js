
// DAY 25: Web Storage, Errors, Dates, Timers and Forms

// TASK 1: localStorage basics
// Prediction: The saved name will appear when the page loads.
const userName = "Sourav";
localStorage.setItem("userName", userName);

const savedName = localStorage.getItem("userName");
document.getElementById("welcome").textContent =
    savedName === null ? "Hello, stranger" : "Welcome back, " + savedName;

document.getElementById("missingKey").textContent =
    "Missing key value: " + localStorage.getItem("notFound");

document.getElementById("forgetBtn").addEventListener("click", function () {
    localStorage.removeItem("userName");
    document.getElementById("welcome").textContent = "Hello, stranger";
});


// TASK 2: Storage holds text
// Prediction: Stored values will be strings, not number or boolean.
localStorage.setItem("number", 5);
localStorage.setItem("dark", false);

const storedNumber = localStorage.getItem("number");
const storedDark = localStorage.getItem("dark");

document.getElementById("storageTypes").textContent =
    "Number type: " + typeof storedNumber +
    " | Dark type: " + typeof storedDark;

document.getElementById("storageBug").textContent =
    "Wrong check result: " + Boolean(storedDark) +
    " | Correct dark mode check: " + (storedDark === "true") +
    " | Number after adding 1: " + (Number(storedNumber) + 1);


// TASK 3: JSON objects and arrays
// Prediction: JSON.stringify converts objects into storable text.
const student = { name: "Sourav", age: 21, city: "Valsad" };
const subjects = ["HTML", "CSS", "JavaScript"];

// Without stringify, an object becomes "[object Object]".
localStorage.setItem("wrongObject", student);

localStorage.setItem("student", JSON.stringify(student));
localStorage.setItem("subjects", JSON.stringify(subjects));

const loadedStudent = JSON.parse(localStorage.getItem("student"));
const loadedSubjects = JSON.parse(localStorage.getItem("subjects"));

loadedStudent.age = 22;
localStorage.setItem("student", JSON.stringify(loadedStudent));

document.getElementById("jsonOutput").textContent =
    "Student: " + loadedStudent.name + ", Age: " + loadedStudent.age +
    " | Subjects: " + loadedSubjects.join(", ");


// TASK 4: try / catch and helpers
// Prediction: Invalid JSON will create a SyntaxError, but catch will handle it.
try {
    JSON.parse("{oops");
} catch (error) {
    document.getElementById("errorOutput").textContent =
        error.name + ": " + error.message;
}

function loadJSON(key, fallback) {
    try {
        const value = localStorage.getItem(key);
        if (value === null) return fallback;
        return JSON.parse(value);
    } catch (error) {
        return fallback;
    }
}

function saveJSON(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (error) {
        console.log("Could not save data:", error.message);
        return false;
    }
}

saveJSON("helperData", { course: "BCA" });

const helperData = loadJSON("helperData", { course: "Unknown" });
document.getElementById("helperOutput").textContent =
    "Loaded course: " + helperData.course;


// TASK 5: localStorage vs sessionStorage
// Prediction: localStorage survives refresh; sessionStorage is for this tab session.
let clicks = Number(localStorage.getItem("clicks") || 0);
document.getElementById("clickCount").textContent = clicks;

document.getElementById("clickBtn").addEventListener("click", function () {
    clicks++;
    localStorage.setItem("clicks", clicks);
    document.getElementById("clickCount").textContent = clicks;
});

document.getElementById("resetClickBtn").addEventListener("click", function () {
    clicks = 0;
    localStorage.setItem("clicks", clicks);
    document.getElementById("clickCount").textContent = clicks;
});

let visits = Number(sessionStorage.getItem("visits") || 0);
visits++;
sessionStorage.setItem("visits", visits);
document.getElementById("visitCount").textContent = visits;


// TASK 6: Theme persistence
// Prediction: The saved theme will be restored; otherwise system preference is used.
const themeButton = document.getElementById("themeBtn");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
    themeButton.textContent =
        theme === "dark" ? "Enable Light Mode" : "Enable Dark Mode";
    localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
const initialTheme = savedTheme ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

applyTheme(initialTheme);

themeButton.addEventListener("click", function () {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(newTheme);
});


// TASK 7: To-do app with state, save and render
// Prediction: Tasks will load from storage and the list will update after changes.
let todos = loadJSON("todos", []);
let currentFilter = "all";

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");
const todoError = document.getElementById("todoError");

function saveTodos() {
    saveJSON("todos", todos);
}

function render() {
    todoList.textContent = "";

    const filteredTodos = todos.filter(function (todo) {
        if (currentFilter === "active") return !todo.done;
        if (currentFilter === "done") return todo.done;
        return true;
    });

    filteredTodos.forEach(function (todo) {
        const li = document.createElement("li");
        const taskText = document.createElement("span");
        const deleteButton = document.createElement("button");

        taskText.textContent = todo.text;
        if (todo.done) taskText.classList.add("done");

        deleteButton.textContent = "Delete";
        deleteButton.dataset.id = todo.id;
        deleteButton.className = "deleteTodo";

        li.dataset.id = todo.id;
        li.append(taskText, deleteButton);
        todoList.appendChild(li);
    });

    const remaining = todos.filter(todo => !todo.done).length;
    document.getElementById("itemsLeft").textContent =
        remaining + " items left";
}

todoForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const text = todoInput.value.trim();

    if (text === "") {
        todoError.textContent = "Please enter a task.";
        return;
    }

    todoError.textContent = "";
    todos.push({
        id: Date.now().toString(),
        text: text,
        done: false
    });

    saveTodos();
    render();
    todoInput.value = "";
});

todoList.addEventListener("click", function (event) {
    const li = event.target.closest("li");
    if (!li) return;

    const id = li.dataset.id;

    if (event.target.classList.contains("deleteTodo")) {
        todos = todos.filter(todo => todo.id !== id);
    } else {
        const selectedTodo = todos.find(todo => todo.id === id);
        if (selectedTodo) selectedTodo.done = !selectedTodo.done;
    }

    saveTodos();
    render();
});

document.querySelectorAll(".filterBtn").forEach(function (button) {
    button.addEventListener("click", function () {
        currentFilter = button.dataset.filter;
        render();
    });
});

document.getElementById("clearCompleted").addEventListener("click", function () {
    todos = todos.filter(todo => !todo.done);
    saveTodos();
    render();
});

render();


// TASK 8: Dates
// Prediction: getMonth() starts from 0, so December is month 11.
const today = new Date();
const weekdays = [
    "Sunday", "Monday", "Tuesday", "Wednesday",
    "Thursday", "Friday", "Saturday"
];

const endOfYear = new Date(today.getFullYear(), 11, 31);
const todayMidnight = new Date(
    today.getFullYear(), today.getMonth(), today.getDate()
);
const daysLeft = Math.ceil(
    (endOfYear - todayMidnight) / (1000 * 60 * 60 * 24)
);

const futureDate = new Date(today);
futureDate.setDate(today.getDate() + 30);

const dateOutput = document.getElementById("dateOutput");
dateOutput.textContent =
    "Year: " + today.getFullYear() +
    " | Month number: " + (today.getMonth() + 1) +
    " | Day: " + today.getDate() +
    " | Weekday: " + weekdays[today.getDay()] +
    " | Time: " + today.toLocaleTimeString() +
    " | Today: " + today.toLocaleDateString("en-IN", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    }) +
    " | Days until 31 December: " + daysLeft +
    " | Date after 30 days: " + futureDate.toDateString();

document.getElementById("ageBtn").addEventListener("click", function () {
    const birthdayValue = document.getElementById("birthday").value;
    const ageOutput = document.getElementById("ageOutput");

    if (!birthdayValue) {
        ageOutput.textContent = "Please select your birthday.";
        return;
    }

    const birthday = new Date(birthdayValue + "T00:00:00");

    if (birthday > todayMidnight) {
        ageOutput.textContent = "Birthday cannot be in the future.";
        return;
    }

    let age = today.getFullYear() - birthday.getFullYear();

    const birthdayNotReached =
        today.getMonth() < birthday.getMonth() ||
        (today.getMonth() === birthday.getMonth() &&
         today.getDate() < birthday.getDate());

    if (birthdayNotReached) age--;

    ageOutput.textContent = "Your age is " + age + " years.";
});

// Month 12 overflows into January of the next year.
console.log("new Date(2026, 12, 25):", new Date(2026, 12, 25));


// TASK 9: Timers
// Prediction: setInterval repeats; setTimeout runs once after its delay.
function updateClock() {
    document.getElementById("clock").textContent =
        new Date().toLocaleTimeString();
}

updateClock();
setInterval(updateClock, 1000);

let copiedTimer;

document.getElementById("copyBtn").addEventListener("click", function () {
    const message = document.getElementById("copiedMessage");

    clearTimeout(copiedTimer);
    message.textContent = "Copied!";

    copiedTimer = setTimeout(function () {
        message.textContent = "";
    }, 2000);
});

let countdown = 10;
let countdownTimer = null;

document.getElementById("startTimer").addEventListener("click", function () {
    if (countdownTimer !== null) return;

    if (countdown <= 0) countdown = 10;
    document.getElementById("countdown").textContent = countdown;

    countdownTimer = setInterval(function () {
        countdown--;
        document.getElementById("countdown").textContent = countdown;

        if (countdown <= 0) {
            clearInterval(countdownTimer);
            countdownTimer = null;
        }
    }, 1000);
});

document.getElementById("stopTimer").addEventListener("click", function () {
    clearInterval(countdownTimer);
    countdownTimer = null;
});


// TASK 10: FormData
// Prediction: FormData collects form values; getAll returns all checked skills.
const detailsForm = document.getElementById("detailsForm");
const savedSubmissions = document.getElementById("savedSubmissions");

function renderSubmissions() {
    savedSubmissions.textContent = "";
    const submissions = loadJSON("submissions", []);

    submissions.forEach(function (submission) {
        const li = document.createElement("li");
        li.textContent =
            submission.name + " | " + submission.email +
            " | " + submission.course;
        savedSubmissions.appendChild(li);
    });
}

detailsForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const formData = new FormData(detailsForm);
    const data = Object.fromEntries(formData);
    data.skills = formData.getAll("skills");

    console.log("Form data:", data);
    console.log("Skills:", formData.getAll("skills"));

    document.getElementById("formSummary").textContent =
        "Name: " + data.name +
        " | Email: " + data.email +
        " | Gender: " + data.gender +
        " | Skills: " + data.skills.join(", ") +
        " | Course: " + data.course;

    const submissions = loadJSON("submissions", []);
    submissions.push(data);
    saveJSON("submissions", submissions);

    renderSubmissions();
    detailsForm.reset();
});

renderSubmissions();


// TASK 11: Custom validation
// Prediction: The browser will show custom messages for missing or invalid passwords.
const passwordInput = document.getElementById("passwordInput");
const passwordError = document.getElementById("passwordError");

passwordInput.addEventListener("input", function () {
    const value = passwordInput.value;

    // Clear the previous custom error before checking again.
    passwordInput.setCustomValidity("");

    if (passwordInput.validity.valueMissing) {
        passwordInput.setCustomValidity("Password is required.");
    } else if (passwordInput.validity.tooShort) {
        passwordInput.setCustomValidity("Password must have at least 8 characters.");
    } else if (!/\d/.test(value)) {
        passwordInput.setCustomValidity("Password must contain at least one digit.");
    }

    passwordError.textContent = passwordInput.validationMessage;
});

document.getElementById("passwordForm").addEventListener("submit", function (event) {
    event.preventDefault();

    if (!passwordInput.checkValidity()) {
        passwordError.textContent = passwordInput.validationMessage;
    } else {
        passwordError.textContent = "Password is valid.";
    }
});


// TASK 12: Debug challenge - 7 mistakes corrected
// Prediction: These fixes will prevent storage, JSON, date and null errors.

// Mistake 1: Objects must be converted to JSON text before storage.
localStorage.setItem("user", JSON.stringify({ name: "Asha", age: 20 }));

// Mistake 2: JSON requires double quotes around property names and strings.
const settings = JSON.parse('{"theme": "dark"}');

// Mistake 3: localStorage stores text, so compare with the string "true".
localStorage.setItem("dark", "false");
const dark = localStorage.getItem("dark");

if (dark === "true") {
    document.body.classList.add("dark");
}

// Mistake 4: getItem returns text, so convert it to a number before adding.
localStorage.setItem("count", 5);
const count = Number(localStorage.getItem("count")) + 1;
console.log("Correct count:", count);

// Mistake 5: Month numbers start at 0, so December is 11, not 12.
const d = new Date(2026, 11, 25);
console.log("December month index:", d.getMonth());

// Mistake 6: Clear the interval when it is no longer needed.
const id = setInterval(() => console.log("tick"), 1000);
setTimeout(() => clearInterval(id), 3000);

// Mistake 7: A missing key returns null, so check before reading length.
const saved = localStorage.getItem("missing");
console.log("Saved length:", saved === null ? 0 : saved.length);
