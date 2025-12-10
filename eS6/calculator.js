import * as operation from "./operation.js";

const sum = operation.add(10, 20);        
const diff = operation.subtract(20, 2);   
const product = operation.multiply(5, 6); 
const quotient = operation.divide(100, 0); 
const pow = operation.power(2, 5);        

const results = { sum, diff, product, quotient, pow };

for (const [key, value] of Object.entries(results)) {
    console.log(`${key} \u2192 ${value}`);
}
