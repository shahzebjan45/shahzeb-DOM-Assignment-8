 
// Task 1: Add Two Numbers
 
function addNumbers(a, b) {
  return a + b;
}
console.log("Task 1:", addNumbers(3, 5)); // 8


 
// Task 2: Check Even or Odd
 
function checkEvenOdd(num) {
  return num % 2 === 0 ? "Even" : "Odd";
}
console.log("Task 2:", checkEvenOdd(7)); // Odd


 
// Task 3: Celsius to Fahrenheit
 
function celsiusToFahrenheit(celsius) {
  return celsius * 1.8 + 32;
}
console.log("Task 3:", celsiusToFahrenheit(0)); // 32


 
// Task 4: Return Full Name
 
function fullName(firstName, lastName) {
  return firstName + " " + lastName;
}
console.log("Task 4:", fullName("shahzeb", "Khan"));


 
// Task 5: Square a Number
 
function squareNumber(num) {
  return num * num;
}
console.log("Task 5:", squareNumber(4)); // 16


 
// Task 6: Count Vowels
 
function countVowels(str) {
  let count = 0;
  let vowels = "aeiou";
  str = str.toLowerCase();

  for (let char of str) {
    if (vowels.includes(char)) {
      count++;
    }
  }
  return count;
}
console.log("Task 6:", countVowels("Hello")); // 2


 
// Task 7: Find Maximum of Three Numbers
 
function maxOfThree(a, b, c) {
  let max = a;
  if (b > max) max = b;
  if (c > max) max = c;
  return max;
}
console.log("Task 7:", maxOfThree(3, 9, 5)); // 9


 
// Task 8: Reverse a String
 
function reverseString(str) {
  return str.split("").reverse().join("");
}
console.log("Task 8:", reverseString("abc")); // cba


 
// Task 9: Palindrome Check
 
function isPalindrome(word) {
  word = word.toLowerCase();
  return word === reverseString(word);
}
console.log("Task 9:", isPalindrome("Madam")); // true


 
// Task 10: Factorial
 
function factorial(num) {
  let result = 1;
  for (let i = 1; i <= num; i++) {
    result *= i;
  }
  return result;
}
console.log("Task 10:", factorial(5)); // 120


 
// Task 11: Largest Number in Array
 
function largestInArray(arr) {
  let max = arr[0];
  for (let num of arr) {
    if (num > max) max = num;
  }
  return max;
}
console.log("Task 11:", largestInArray([3, 7, 2, 9, 5]));


 
// Task 12: Return Even Numbers Only
 
function evenNumbers(arr) {
  let evens = [];
  for (let num of arr) {
    if (num % 2 === 0) {
      evens.push(num);
    }
  }
  return evens;
}
console.log("Task 12:", evenNumbers([1, 2, 3, 4])); // [2,4]


 
// Task 13: Sum of Array Numbers
 
function sumArray(arr) {
  let sum = 0;
  for (let num of arr) {
    sum += num;
  }
  return sum;
}
console.log("Task 13:", sumArray([1, 2, 3])); // 6


 
// Task 14: Calculate Discount Price
 
function calculateDiscount(price, discountPercent) {
  let discountAmount = (price * discountPercent) / 100;
  return price - discountAmount;
}
console.log("Task 14:", calculateDiscount(100, 20)); // 80


 
// Task 15: Generate 4-Digit OTP
 
function generateOTP() {
  return Math.floor(1000 + Math.random() * 9000);
}
console.log("Task 15 OTP:", generateOTP());

 
// Task 16: Count Words in a Sentence
 
function countWords(sentence) {
  sentence = sentence.trim();
  if (sentence === "") return 0;
  return sentence.split(/\s+/).length;
}
console.log("Task 16:", countWords(" Hello world ")); // 2


 
// Task 17: Student Grade Calculator
 
function calculateGrade(marks) {
  if (marks >= 90) return "A";
  else if (marks >= 75) return "B";
  else if (marks >= 50) return "C";
  else return "Fail";
}
console.log("Task 17:", calculateGrade(82));


 
// Task 18: Voting Eligibility
 
function checkVotingEligibility(age) {
  return age >= 18 ? "Eligible" : "Not Eligible";
}
console.log("Task 18:", checkVotingEligibility(17));


