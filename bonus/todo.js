import { tasks } from "./storage.js";

export function addTask(task) {
    tasks.push(task);
}

export function removeTask(task){
    const index = tasks.indexOf(task);
    if (index > -1){
        tasks.splice(index, 1);
        console.log(`Task "${task}" removed successfully.`);
        return true;

    }
    return false;
}

export function listTasks(){
    if (tasks.length === 0) {
        return "No tasks available";
    }
    return tasks;
}



