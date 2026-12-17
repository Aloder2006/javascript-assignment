// Part 1

// 1
const result = Number("123") + 7;
console.log(result);

// 2
function checkFalsy(value) {
  if (!value) return "Invalid";
  return "Valid";
}
console.log(checkFalsy(0));

// 3
for (let i = 1; i <= 10; i++) {
  if (i % 2 === 0) continue;
  console.log(i);
}

// 4
const numbers = [1, 2, 3, 4, 5];
const evens = numbers.filter((n) => n % 2 === 0);
console.log(evens);

// 5
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const merged = [...arr1, ...arr2];
console.log(merged);

// 6
function getDay(num) {
  switch (num) {
    case 1: return "Sunday";
    case 2: return "Monday";
    case 3: return "Tuesday";
    case 4: return "Wednesday";
    case 5: return "Thursday";
    case 6: return "Friday";
    case 7: return "Saturday";
    default: return "Invalid day";
  }
}
console.log(getDay(2));

// 7
const words = ["a", "ab", "abc"];
const lengths = words.map((word) => word.length);
console.log(lengths);

// 8
function check(num) {
  if (num % 3 === 0 && num % 5 === 0) return "Divisible by both";
  return "Not divisible by both";
}
console.log(check(15));

// 9
const square = (num) => num * num;
console.log(square(5));

// 10
const person = { name: "John", age: 25 };
function formatPerson({ name, age }) {
  return `${name} is ${age} years old`;
}
console.log(formatPerson(person));

// 11
function sum(...nums) {
  let total = 0;
  for (let i = 0; i < nums.length; i++) {
    total += nums[i];
  }
  return total;
}
console.log(sum(1, 2, 3, 4, 5));

// 12
function getMessage() {
  return new Promise((resolve) => {
    setTimeout(() => resolve("Success"), 3000);
  });
}
getMessage().then((msg) => console.log(msg));

// 13
function largest(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) max = arr[i];
  }
  return max;
}
console.log(largest([1, 3, 7, 2, 4]));

// 14
function getKeys(obj) {
  return Object.keys(obj);
}
console.log(getKeys({ name: "John", age: 30 }));

// 15
function splitWords(str) {
  return str.split(" ");
}
console.log(splitWords("The quick brown fox"));


// Part 2

// 1. forEach vs for...of
// forEach is a method on arrays, it runs a function on each element and returns nothing, and you can't break out of it.
// for...of is a normal loop, it works on any iterable and you can use break and continue inside it.
// I use forEach to go over the whole array, and for...of when I may need to stop early or use await.

// 2. Hoisting and TDZ
// Hoisting means the declarations are moved to the top of the scope before the code runs.
// A function can be called before it is written, and var gives undefined if you read it early.
// let and const are hoisted too but they are not initialized, so reading them before their line throws a ReferenceError, and that time is called the Temporal Dead Zone.

// 3. == vs ===
// === checks the value and the type, while == converts the types first.
// So "5" == 5 is true but "5" === 5 is false, and that is why I use ===.

// 4. try-catch and async
// try runs the code and catch receives the error if anything throws inside it.
// In async code the error comes later when the promise rejects, so without try-catch around the await it becomes an unhandled rejection and nothing handles it.

// 5. Conversion vs coercion
// Conversion is when I convert it myself, like Number("123").
// Coercion is when JavaScript converts it by itself, like "5" + 2 giving "52".
