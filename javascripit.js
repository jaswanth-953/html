var oldVar = "I'm a var"; 
let name = "John";       
const PI = 3.1416;       

console.log("Name:", name);
console.log("PI value:", PI);

let age = 25;                        
let isStudent = true;                
let hobbies = ["Reading", "Gaming"]; 
let person = { firstName: "Alice", lastName: "Smith" };
let nothing = null;                
let notDefined;                    

console.log("Data Types:");
console.log(typeof age, typeof name, typeof hobbies, typeof person);

let fruits = ["Apple", "Banana", "Mango"];
fruits.push("Orange");   
fruits.unshift("Grapes");
console.log("Fruits:", fruits);

fruits.pop();
fruits.shift();

fruits.forEach(f => console.log("Fruit:", f));

let upperFruits = fruits.map(f => f.toUpperCase());
console.log("Upper Fruits:", upperFruits);

let longNames = fruits.filter(f => f.length > 5);
console.log("Long names:", longNames);

function greet(userName) {
    return Hello, ${userName}!;
}
console.log(greet("Sam"));

const square = function(num) {
    return num * num;
};
console.log("Square:", square(4));
const multiply = (a, b) => a * b;
console.log("Multiply:", multiply(3, 5));

for (let i = 1; i <= 3; i++) {
    console.log("For loop i:", i);
}

let count = 0;
while (count < 3) {
    console.log("While loop count:", count);
    count++;
}

for (let hobby of hobbies) {
    console.log("Hobby:", hobby);
}

for (let key in person) {
    console.log(key, person[key]);
}
