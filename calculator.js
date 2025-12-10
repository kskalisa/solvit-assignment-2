const operation = require("./operation");

// compute named results (example numbers chosen so `sum -> 30` and `diff -> 18`)
const sum = operation.add(10, 20);        // 30
const diff = operation.subtract(20, 2);   // 18
const product = operation.multiply(5, 6); // 30
const quotient = operation.divide(100, 5); // 20
const pow = operation.power(2, 5);        // 32

const results = { sum, diff, product, quotient, pow };

for (const [key, value] of Object.entries(results)) {
    console.log(`${key} \u2192 ${value}`);
}



