import { square, cube, sqrt, capitalize } from "./utils/index.js";

import { searchById, searchByName, filterByAge } from "./search.js";
import * as tasks from "./bonus/todo.js";

console.log(`square(5) = ${square(5)}`);
console.log(`cube(3) = ${cube(3)}`);
console.log(`sqrt(16) = ${sqrt(16)}`);
console.log(`sqrt(-4) = ${sqrt(-4)}`);
console.log(capitalize('hello world'));


// valid searches (id)
console.log(`Found student: ${JSON.stringify(searchById(2))}`);
// invalid (id)
console.log(`${JSON.stringify(searchById(10))}`);

// mixed-case test (name)
console.log(`Found student: ${JSON.stringify(searchByName("joLiVeT"))}`);

// filter by age
console.log(`Students aged 21 and above: ${JSON.stringify(filterByAge(21))}`);

console.log("\n --- To- Do Manager --- \n");
tasks.addTask("Complete the assignment");
tasks.addTask("Complete Edson's project");
tasks.addTask("Upload My Assignment to Canvas");

for (const task of tasks.listTasks()) {
    console.log(`task added: ${task}`);
}
console.log("\nRemoving a task: ");
tasks.removeTask("Complete Edson's project");

console.log("\n All Tasks: \n");
console.log(`${tasks.listTasks().join("\n")}`);





