 // Step 2: for Loop (Simple Counting)

// A teacher wants to print roll numbers from 1 to 5

for (let rollNumber = 1; rollNumber <= 5; rollNumber++) {
    console.log("Roll Number:", rollNumber);
}

// Step 3: while Loop (Simple Condition)

// A shop is selling items one by one until stock is finished

let itemNumber = 1; // Start counting from 1
let stock = 3;      // Total items in stock

while (itemNumber <= stock) { // Loop runs while itemNumber is less than or equal to stock
    console.log("Item Number:", itemNumber);
    itemNumber++; // Increase itemNumber by 1 after each loop
}


// Step 4: do-while Loop (Run at Least Once)

// Correct PIN
// const correctPIN = "1234"; // Set the correct PIN

// let userPIN; // Variable to store user input

// do {
    // Ask user to enter PIN
    // userPIN = prompt("Enter your PIN:");
// } while (userPIN !== correctPIN); // Repeat until PIN is correct

// Show success message
// alert("PIN is correct! Access granted.");



// Step 5: Loop with User Input (Very Easy)

// Ask user how many times to print "Hello"
let times = prompt("How many times do you want to print Hello?");

// Convert input to a number (prompt returns string)
times = Number(times);

// Use a for loop to print Hello
for (let i = 1; i <= times; i++) {
    console.log("Hello");
}


// Print numbers from 10 to 1
for (let i = 10; i >= 1; i--) {
    console.log(i);
}

//bonus program
// Print even numbers from 1 to 10
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) { // Check if number is divisible by 2
        console.log(i);
    }
}
