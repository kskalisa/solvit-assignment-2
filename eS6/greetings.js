 export function sayHello(name, time){
    if (time < 12){
        return `Good Morning, ${name}!`;
    }
    else if (time < 18){
        return `Good Afternoon, ${name}!`;
    }
    else {
        return `Good Evening, ${name}!`;
    }
 }