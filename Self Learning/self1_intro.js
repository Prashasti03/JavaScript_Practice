// printing hello world - this is a single line comment
/* this is multi-line comment */
console.log("Hello, World!");
document.writeln("hello world")

// declaring variables using var, let and const
var name = "John"; // Can be redeclared and updated
let age = 25; // Can be updated but not redeclared
const PI = 3.14; // Cannot be updated or redeclared

// scope of var, let and const
function example() {
var x = 10; // Function scope
let y = 20; // Block scope
const z = 30; // Block scope
console.log(x, y, z); // Works fine
}
console.log(x, y, z); // Error: x, y and z are not defined