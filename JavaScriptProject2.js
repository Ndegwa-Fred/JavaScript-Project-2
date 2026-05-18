// ============================================
// Section 1: STRING MANIPULATION FUNCTIONS
// ============================================

//----------------------------------------------------------------------------------------------------

// 1.1 Reverse a String: Write a function that reverses a given string.

function reverseString(str) {
  const arr = str.split("");      // step 1 — store result in variable
  const reversed = arr.reverse(); // step 2 — reverse that array
  const result = reversed.join(""); // step 3 — join back to string
  return result;
}
//Testing the function 
console.log("Reverse string hello:", reverseString("hello"));        // "olleh"
console.log("Reverse string Diego:", reverseString("Diego"));        // "ogeiD"
console.log("Reverse string JavaScript:", reverseString("JavaScript"));   // "tpircSavaJ"

//-------------------------------------------------------------------------------------------------------

// 1.2 Count Characters: Create a function that counts the number of characters in a string.
function countCharacters(str) {
  return str.length;
}

//Testing the function
console.log("Count characters hello:", countCharacters("hello"));        // 5
console.log("Count characters Diego:", countCharacters("Diego"));        // 5
console.log("Count characters JavaScript:", countCharacters("JavaScript"));   // 10

//-------------------------------------------------------------------------------------------------------

// 1.3 Capitalize Words: Implement a function that capitalizes the first letter of each word in a sentence.
function capitalizeWords(str) {
  return str
    .split(" ")
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

// Testing the function
console.log("Capitalize words hello world:", capitalizeWords("hello world"));        // "Hello World"
console.log("Capitalize words javascript is fun:", capitalizeWords("javascript is fun")); // "Javascript Is Fun"
console.log("Capitalize words go my code:", capitalizeWords("go my code"));        // "Go My Code"

//-------------------------------------------------------------------------------------------------------   

// ============================================
// Section 2: ARRAY MANIPULATION FUNCTIONS
// ============================================

//--------------------------------------------------------------------------------------------------------

//2.1 Find Maximum and Minimum: Write functions to find the maximum and minimum values in an array of numbers.
function findMax(arr) {
  return Math.max(...arr);
}

function findMin(arr) {
  return Math.min(...arr);
}
// Testing the functions
const numbers = [3, 7, 15, 118, 9, 4, 6, 56, 16];
console.log("From the array of numbers:", numbers);
console.log("Maximum value:", findMax(numbers)); // 118
console.log("Minimum value:", findMin(numbers)); // 4

//-----------------------------------------------------------------------------------------------------------

//2.2 Sum of Array: Create a function that calculates the sum of all elements in an array.
function sumArray(arr) {
  return arr.reduce((acc, curr) => acc + curr, 0); 
}
  // Using reduce to sum up the elements of the array iteratively, 
  // Starting with an initial value of 0 , and 2 arguments in the callback function:
  // 1st argument  is the accumulator (acc) and 2nd argument is the current value (curr) being processed in the array.
  // The current element being processed is represented by curr.

// Testing the function
console.log("Sum of above array is:", sumArray(numbers)); // 234

//---------------------------------------------------------------------------------------------------------

//2.3 Filter Array: Implement a function that filters out elements from an array based on a given condition.
function filterArray(arr, condition) {
  return arr.filter(condition);
} 
const evenNumbers = filterArray(numbers, num => num % 2 === 0);
console.log("Even numbers from the array:", evenNumbers); // [118, 4, 6, 56, 16]

//--------------------------------------------------------------------------------------------------------

// ============================================
// Section 3: OBJECT MANIPULATION FUNCTIONS
// ============================================ 

//--------------------------------------------------------------------------------------------------------

//3.1 Factorial: Write a function to calculate the factorial of a given number.
function factorial(n) {
  if (n < 0) {
    return "Factorial is not defined for negative numbers.";
  }
  if (n === 0 || n === 1) {
    return 1;
  }
  return n * factorial(n - 1);
}
// Testing the function
console.log("Factorial of 5:", factorial(5)); // 120
console.log("Factorial of 0:", factorial(0)); // 1
console.log("Factorial of -3:", factorial(-3)); // "Factorial is not defined for negative numbers."
console.log("Factorial of 1:", factorial(1)); // 1   

//---------------------------------------------------------------------------------------------------------

//3.2 Prime Number Check: Create a function to check if a number is prime or not.
function isPrime(n) {
  if (n < 2) {
    return false;
  }
  for (let i = 2; i <= Math.sqrt(n); i++) {
    if (n % i === 0) {
      return false;
    }
  }
  return true;
}
// Testing the function
console.log("Is 17 a prime number?", isPrime(17)); // true
console.log("Is 15 a prime number?", isPrime(15)); // false
console.log("Is 2 a prime number?", isPrime(2)); // true
console.log("Is -5 a prime number?", isPrime(-5)); // false

//---------------------------------------------------------------------------------------------------------

//3.3 Fibonacci Sequence: Create a function that generates the Fibonacci sequence up to a specified number of terms.
function fibonacci(n) {
  if (n <= 0) {
    return [];
  }
  if (n === 1) {
    return [0];
  }
  if (n === 2) {
    return [0, 1];
  }
  const fib = [0, 1];
  for (let i = 2; i < n; i++) {
    fib[i] = fib[i - 1] + fib[i - 2];
  }
  return fib;
}
// Testing the function
console.log("Fibonacci sequence up to 10 terms:", fibonacci(10)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
console.log("Fibonacci sequence up to 14 terms:", fibonacci(14)); // [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144, 233]

//---------------------------------------------------------------------------------------------------------
 
// ========================================================================================================



