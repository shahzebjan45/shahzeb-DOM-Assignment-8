// Selecting elements from the DOM
const paragraph = document.getElementById('myParagraph');
const addBtn = document.getElementById('addBtn');
const removeBtn = document.getElementById('removeBtn');
const toggleBtn = document.getElementById('toggleBtn');
const checkBtn = document.getElementById('checkBtn');
const buyBtn = document.getElementById('buyBtn');
const darkBtn = document.getElementById('darkBtn');

// Task 1: Add a Class
addBtn.addEventListener('click', () => {
    paragraph.classList.add('highlight');
});

// Task 2: Remove a Class
removeBtn.addEventListener('click', () => {
    paragraph.classList.remove('highlight');
});

// Task 3: Toggle a Class
toggleBtn.addEventListener('click', () => {
    paragraph.classList.toggle('highlight');
});

// Task 4: Check Class Exists
checkBtn.addEventListener('click', () => {
    if (paragraph.classList.contains('highlight')) {
        alert("Class exists");
    } else {
        alert("Class not exists");
    }
});

// Task 5: Button Active State (Real World)
buyBtn.addEventListener('click', () => {
    buyBtn.classList.toggle('active-btn');
});

// Task 6: Dark Mode (Industry Example)
darkBtn.addEventListener('click', () => {
    // We target the body element directly
    document.body.classList.toggle('dark-mode');
});