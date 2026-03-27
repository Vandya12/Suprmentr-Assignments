let choice = prompt("Enter operation (+, -, *, /):");
let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));

if (choice === '+') {
    console.log("Result:", a + b);
}
else if (choice === '-') {
    console.log("Result:", a - b);
}
else if (choice === '*') {
    console.log("Result:", a * b);
}
else if (choice === '/') {
    if (b === 0) {
        console.log("Error: Division by zero is not allowed");
    } else {
        console.log("Result:", a / b);
    }
}
else {
    console.log("Invalid operation");
}