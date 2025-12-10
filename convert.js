function convertCelsius(celsius){

    if (typeof celsius !== 'number' || Number.isNaN(celsius)) {
        return 'Invalid input';
    }

    const fahrenheit = (celsius * 9) / 5 + 32;

    let label;
    if (celsius >= 30) {
        label = 'Hot';
    } else if (celsius >= 15) {
        label = 'Warm';
    } else {
        label = 'Cold';
    }

    return `${celsius}°C = ${Math.round(fahrenheit)}°F (${label})`;
}

module.exports = { convertCelsius };

console.log(convertCelsius(25));