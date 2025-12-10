import { multiply } from './operation.js';
import {sayHello} from './greetings.js';

const a = 6;
const b = 7;

const product = multiply(a, b);
const results = (typeof product === 'number' && product % 2 === 0)
	? 'Even Number'
	: 'Odd Number';

console.log(`${a} × ${b} = ${product} (${results})`);

console.log(`${sayHello('Alice',11)}`);