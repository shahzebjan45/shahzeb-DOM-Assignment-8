// script.js - Assignment 8 Solution

// 1. DOM Elements ko select karna
const nameInput = document.getElementById("nameInput");
const saveBtn = document.getElementById("saveBtn");
const removeBtn = document.getElementById("removeBtn");
const displayName = document.getElementById("displayName");
const themeToggle = document.getElementById("themeToggle");
const clearAllBtn = document.getElementById("clearAllBtn");

window.onload = () => {
  const savedName = localStorage.getItem("user_name");
  if (savedName) {
    displayName.textContent = `Saved Name: ${JSON.parse(savedName)}`;
  }

  const isDarkMode = localStorage.getItem("darkModeEnabled");
  if (JSON.parse(isDarkMode) === true) {
    document.body.classList.add("dark-mode");
  }
};

// TASK 1 & 3:
saveBtn.addEventListener("click", () => {
  const val = nameInput.value;
  if (val) {
    localStorage.setItem("user_name", JSON.stringify(val));
    displayName.textContent = `Saved Name: ${val}`; // [cite: 256]
    nameInput.value = ""; // Input clear kar dena
  }
});

// TASK 4:
removeBtn.addEventListener("click", () => {
  localStorage.removeItem("user_name");
  displayName.textContent = "No name saved yet.";
});

// TASK 5:
themeToggle.addEventListener("click", () => {
  // Toggle class on body
  document.body.classList.toggle("dark-mode");

  // Check karein ke ab dark mode hai ya nahi
  const activeStatus = document.body.classList.contains("dark-mode");

  // Boolean value ko stringify karke save karein
  localStorage.setItem("darkModeEnabled", JSON.stringify(activeStatus));
});

// TASK 6:
clearAllBtn.addEventListener("click", () => {
  localStorage.clear();
  location.reload(); // Page refresh karke UI reset karein
});
