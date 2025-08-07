// ======================
// Part 1: Variables and Conditionals
// ======================
let userName = "David";
let age = 25;

if (age >= 18) {
  console.log(`${userName} is an adult.`);
} else {
  console.log(`${userName} is a minor.`);
}

// ======================
// Part 2: Custom Functions
// ======================

// Function to greet the user
function greetUser(name) {
  return `Hello, ${name}! Welcome to the JS assignment.`;
}

// Function to calculate the square of a number
function square(num) {
  return num * num;
}

// Log function output
console.log(greetUser(userName));
console.log(`The square of 5 is ${square(5)}`);

// ======================
// Part 3: Loop Examples
// ======================

// For loop: Print numbers 1 to 5
for (let i = 1; i <= 5; i++) {
  console.log("Number: " + i);
}

// While loop: Countdown from 3
let count = 3;
while (count > 0) {
  console.log("Countdown: " + count);
  count--;
}

// ======================
// Part 4: DOM Interactions
// ======================

// 1. Change text when button is clicked
const button = document.getElementById("start-btn");
button.addEventListener("click", function () {
  const msg = document.getElementById("message");
  msg.textContent = greetUser(userName);

  // 2. Dynamically add list items
  const ul = document.getElementById("list-container");
  ul.innerHTML = ""; // Clear previous items

  for (let i = 1; i <= 5; i++) {
    const li = document.createElement("li");
    li.textContent = `Item ${i}`;
    ul.appendChild(li);
  }

  // 3. Change the title style
  const title = document.getElementById("main-title");
  title.style.color = "green";
});
