function square(n){
    return n * n;
}

function cube(n){
    return n * n * n;
}

function sqrt(n){
    if (n < 0){
        return "Error: negative values not supported";
    }
    return Math.sqrt(n);
}

module.exports = {square, cube, sqrt};