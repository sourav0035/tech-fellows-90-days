
// Task 1: Selecting elements
// Prediction: Selects title and 3 notes; missing element returns null.
const title = document.getElementById("title");
console.log(title);

console.log(document.querySelector("#title"));

const notes = document.querySelectorAll(".note");
console.log(notes.length);
notes.forEach(note => console.log(note.textContent));

console.log(document.querySelector(".missing"));

try {
    notes.map(note => console.log(note));
} catch (error) {
    console.log(error.message);
}
// Error: notes.map is not a function. NodeList uses forEach.

// Task 2: textContent and innerHTML
// Prediction: Changes heading, paragraphs and input value.
title.textContent = "JavaScript DOM Practice";

document.querySelector("#paragraph1").innerHTML = "Learn <b>JavaScript</b>";

document.querySelector("#text1").textContent = "<b>Hello</b>";
document.querySelector("#text2").innerHTML = "<b>Hello</b>";

console.log(document.querySelector("#textInput").value);
document.querySelector("#textInput").value = "New Value";

// Task 3: Attributes and dataset
// Prediction: Changes image, link, button and dataset values.
const photo = document.querySelector("#photo");
photo.src = "https://placehold.co/200x120";
photo.alt = "Updated image";

const link = document.querySelector("#myLink");
link.setAttribute("href", "https://www.google.com");
link.setAttribute("target", "_blank");

document.querySelector("#disabledBtn").disabled = true;

const userData = document.querySelector("#userData");
userData.dataset.id = "5";
userData.dataset.userName = "Asha";

console.log(userData.dataset.id);
console.log(userData.dataset.userName);

// Task 4: Styles and classes
// Prediction: Adds, removes and toggles classes.
const styleText = document.querySelector("#styleText");

styleText.classList.add("highlight");
styleText.classList.add("big");
console.log(styleText.classList.contains("big"));

styleText.classList.remove("highlight");
styleText.classList.toggle("big");

document.querySelector("#colorBox").style.backgroundColor = "orange";

document.querySelector("#darkBtn").addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");
});

// Task 5: Click counter
// Prediction: Count increases to 10; reset returns it to 0.
let count = 0;
const countDisplay = document.querySelector("#count");
const plusBtn = document.querySelector("#plusBtn");
const counterMessage = document.querySelector("#counterMessage");

plusBtn.addEventListener("click", () => {
    count++;
    countDisplay.textContent = count;

    if (count === 10) {
        plusBtn.disabled = true;
        counterMessage.textContent = "Maximum count reached!";
    }
});

document.querySelector("#resetBtn").addEventListener("click", () => {
    count = 0;
    countDisplay.textContent = count;
    plusBtn.disabled = false;
    counterMessage.textContent = "";
});
// If count is declared inside the handler, it resets on every click.

// Task 6: Create and remove elements
// Prediction: Adds non-empty items and deletes them on button click.
const todoInput = document.querySelector("#todoInput");
const todoList = document.querySelector("#todoList");
const todoError = document.querySelector("#todoError");

function addTodo() {
    const value = todoInput.value.trim();

    if (value === "") {
        todoError.textContent = "Please enter an item";
        return;
    }

    todoError.textContent = "";

    const li = document.createElement("li");
    li.textContent = value + " ";

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", () => li.remove());

    li.appendChild(deleteBtn);
    todoList.appendChild(li);

    todoInput.value = "";
    todoInput.focus();
}

document.querySelector("#addBtn").addEventListener("click", addTodo);

// Task 7: Events and event object
// Prediction: Shows event details, Enter adds item, child stops bubbling.
document.querySelector("#eventBtn").addEventListener("click", event => {
    console.log(event.type);
    console.log(event.target);
});

const keyInput = document.querySelector("#keyInput");
const keyList = document.querySelector("#keyList");

keyInput.addEventListener("keydown", event => {
    console.log(event.key);

    if (event.key === "Enter" && keyInput.value.trim() !== "") {
        const li = document.createElement("li");
        li.textContent = keyInput.value.trim();
        keyList.appendChild(li);
        keyInput.value = "";
    }
});

const hoverBox = document.querySelector("#hoverBox");

hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.backgroundColor = "orange";
});

hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.backgroundColor = "lightblue";
});

document.querySelector("#parent").addEventListener("click", event => {
    console.log("Parent:", event.target, event.currentTarget);
});

document.querySelector("#child").addEventListener("click", event => {
    console.log("Child:", event.target, event.currentTarget);
    event.stopPropagation();
});

// Task 8: Live input
// Prediction: Counter updates; warning appears when fewer than 10 remain.
const messageInput = document.querySelector("#messageInput");
const charCount = document.querySelector("#charCount");

messageInput.addEventListener("input", () => {
    const length = messageInput.value.length;
    charCount.textContent = length + " / 100";
    charCount.classList.toggle("warning", 100 - length < 10);
});

document.querySelector("#showPassword").addEventListener("change", event => {
    document.querySelector("#passwordInput").type =
        event.target.checked ? "text" : "password";
});

// Task 9: Event delegation
// Prediction: Clicked list items toggle done; new items also work.
const delegationList = document.querySelector("#delegationList");

delegationList.addEventListener("click", event => {
    const li = event.target.closest("li");

    if (li && delegationList.contains(li)) {
        li.classList.toggle("done");
    }
});

let itemNumber = 5;

document.querySelector("#newItemBtn").addEventListener("click", () => {
    itemNumber++;
    const li = document.createElement("li");
    li.textContent = "Task " + itemNumber;
    delegationList.appendChild(li);
});

// Task 10: Build from data
// Prediction: Displays 5 products and filters them by name.
const products = [
    { name: "Laptop", price: 55000, category: "Electronics" },
    { name: "Mobile", price: 20000, category: "Electronics" },
    { name: "Shoes", price: 1500, category: "Fashion" },
    { name: "Watch", price: 2500, category: "Fashion" },
    { name: "Keyboard", price: 1000, category: "Electronics" }
];

const container = document.querySelector("#productContainer");
const searchInput = document.querySelector("#searchInput");
const noResults = document.querySelector("#noResults");

products.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = "Price: ₹" + product.price;

    const category = document.createElement("p");
    category.textContent = product.category;

    card.append(name, price, category);
    container.appendChild(card);
});

noResults.classList.add("hidden");

searchInput.addEventListener("input", () => {
    const search = searchInput.value.toLowerCase();
    let visible = 0;

    document.querySelectorAll(".product-card").forEach(card => {
        const match = card.querySelector("h3").textContent.toLowerCase().includes(search);
        card.classList.toggle("hidden", !match);
        if (match) visible++;
    });

    noResults.classList.toggle("hidden", visible !== 0);
});

// Task 11: Debug challenge
// 1. Use #btn to select an element by ID.
// 2. Pass showMessage, do not call it immediately.
// 3. Use innerHTML with correct capitalization.
// 4. NodeList uses forEach, not map.
// 5. value is a property, not a function.
// 6. Prevent form submission with preventDefault().
// 7. defer lets the script run after HTML parsing.

const btn = document.querySelector("#btn");

btn.addEventListener("click", showMessage);

function showMessage() {
    document.getElementById("out").innerHTML = "Hello";
}

const items = document.querySelectorAll(".item");
items.forEach(item => item.classList.add("seen"));

const input = document.querySelector("#name");
console.log(input.value);

document.querySelector("form").addEventListener("submit", event => {
    event.preventDefault();
    console.log("sent");
});
