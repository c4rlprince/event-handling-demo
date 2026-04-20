// Step 4.1: Access DOM Elements
const clickBtn = document.getElementById("clickBtn");
const textInput = document.getElementById("textInput");
const selectBox = document.getElementById("selectBox");
const form = document.getElementById("myForm");
const nameInput = document.getElementById("name");
const hoverBox = document.getElementById("hoverBox");
const output = document.getElementById("output");

// Step 4.2: Click Event
clickBtn.addEventListener("click", () => {
    output.innerHTML += "<p>Button clicked!</p>";
});

// Step 4.3: Input Event
textInput.addEventListener("input", (e) => {
    output.innerHTML = `<p>Typing: ${e.target.value}</p>`;
});

// Change Event
selectBox.addEventListener("change", (e) => {
    output.innerHTML = `<p>Selected: ${e.target.value}</p>`;
});

// Step 4.4: Submit Event
form.addEventListener("submit", (e) => {
    e.preventDefault();
    output.innerHTML = `<p>Form submitted: ${nameInput.value}</p>`;
});

// Step 4.5: Keyup Event
textInput.addEventListener("keyup", (e) => {
    output.innerHTML += `<p>Last key: ${e.key}</p>`;
});

// Step 4.6: Mouse Events
hoverBox.addEventListener("mouseover", () => {
    hoverBox.style.background = "lightblue";
    output.innerHTML = "<p>Mouse entered box</p>";
});

hoverBox.addEventListener("mouseout", () => {
    hoverBox.style.background = "#eee";
    output.innerHTML = "<p>Mouse left box</p>";
});

// Step 4.7: Focus & Blur
textInput.addEventListener("focus", () => {
    textInput.style.border = "2px solid green";
});

textInput.addEventListener("blur", () => {
    textInput.style.border = "1px solid #ccc";
});