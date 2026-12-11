// This is comment
/* console.log("This is from sanket");
console.log("Hello world");  */

/**
 * 
 * @param {number} a - The first number
 * @param {number} b - The second number
 * @returns {number} The sum of numbers
 */
function sum(a,b)
{
    return a + b;
}

console.log("Hello world");

document.getElementById('name').innerText = "Hello"

document.getElementById("changeTextButton").onclick = function() {
    document.getElementById('name').innerText = "Hello again"
    document.getElementById('name').style.backgroundColor = "purple"
}

// Variable stores a value
let count;
count = 10;
console.log(count)
console.log(count)
count = 20;
console.log(count);

// Variables rules
/* 
    must start with the letter or $ or _
    after that letter,digit and the _ ans $ allowed
    case sensitive
    cannot use reserve keywords
    spaces not allowed
 */

    let name = "Sanket";
    let $name = "Amit"
    let _name = "Sachin"

    // let 3_name = "abc" not allowed
    let name2 = "sanket"
    let Name2 = "sanket 2"

    let a1,a2,a3;
    a1 = 10;
    a2 = 20;
    a3 = 30;
    console.log(a2)


    //  var and let
    var counter = 100;
    console.log(counter)

    // let
    let  newCounter = 200
    console.log(newCounter)

    const PI  = 3.24

// Datatypes - kind of value be stored

// Primitive types
// 1.Number
// 2.String
// 3.boolean
// 4.undefined - No value unsigned
// 5.null

let first_name = 'Sanket'
let age = 30
let weight= 67.5

console.log(typeof first_name)
console.log(typeof age)
console.log(typeof weight)

let isAdmin = true;
console.log(typeof isAdmin);

console.log(typeof null);


// Reference types :
//  1.Object
//  2.Array

// Object is used to store the complex data in the form of key and value pairs
let userAge = 24
let userName = "Sanket"

let user = {
    name : "Sanket",
    age : 24
}
console.log(user.age);
console.log(user.name);
user.name = "Alice"
console.log(user.name)
console.log(user)

// Array used to hold the multiple values
let fruit1 = "Apple"

let fruit = ['Apple','Mango','Banana']
console.log(fruit)
console.log(typeof fruit)

/* 
Expressions :  expression is a valid unit of code that produces the value

Literal : is a fixed value assigned to the variable

operators  : operators are the symbols that perform operations on the  operand

*/ 


// Arrays - used to store different values
let fruits =["apple","banana","orange","grapes"];
console.log(fruits);
console.log(fruits[0]);
console.log(fruits[1]);

// Array methods
// push
fruits.push("Stawberry");
console.log(fruits);

// Pop
// Get the last fruit -- basically removes the last element and return it
let  lastFruit = fruits.pop();
console.log(fruits);
console.log(lastFruit);

// shift 
// Get the first fruit - add the the element to first
fruits.shift("Pappya");
console.log(fruits);

// unshift
// Remove the first element
fruits.unshift();
console.log(fruits);

// slice
// lets say fruit2
let fruits2 = ["apple","banana","cherry","mango"]
let slicedArray = fruits2.slice(1,3);
console.log(slicedArray);
