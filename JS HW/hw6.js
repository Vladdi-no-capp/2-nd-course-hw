// Задание 1
const task1String = 'js';
console.log(task1String.toUpperCase());

// Задание 2
function getStringsStartingWith(strings, startString) {
    const normalizedStart = startString.toLowerCase();

    return strings.filter((string) =>
        string.toLowerCase().startsWith(normalizedStart)
    );
}

console.log(
    getStringsStartingWith(
        ['Кошка', 'Кит', 'Собака', 'корова'],
        'КО'
    )
);

// Задание 3
const task3Number = 32.58884;
console.log(Math.floor(task3Number));
console.log(Math.ceil(task3Number));
console.log(Math.round(task3Number));

// Задание 4
const task4Numbers = [52, 53, 49, 77, 21, 32];
console.log(Math.min(...task4Numbers));
console.log(Math.max(...task4Numbers));

// Задание 5
function showRandomNumber() {
    const randomNumber = Math.floor(Math.random() * 10) + 1;
    console.log(randomNumber);
}

showRandomNumber();

// Задание 6
function getRandomNumbers(number) {
    const randomNumbers = [];
    const arrayLength = Math.floor(number / 2);

    for (let i = 0; i < arrayLength; i++) {
        randomNumbers.push(Math.floor(Math.random() * (number + 1)));
    }

    return randomNumbers;
}

console.log(getRandomNumbers(10));

// Задание 7
function getRandomNumberInRange(firstNumber, secondNumber) {
    const minNumber = Math.min(firstNumber, secondNumber);
    const maxNumber = Math.max(firstNumber, secondNumber);

    return Math.floor(Math.random() * (maxNumber - minNumber + 1)) + minNumber;
}

console.log(getRandomNumberInRange(5, 15));

// Задание 8
console.log(new Date());

// Задание 9
const currentDate = new Date();
const dateAfter73Days = new Date(currentDate);
dateAfter73Days.setDate(dateAfter73Days.getDate() + 73);
console.log(dateAfter73Days);

// Задание 10
function formatDate(date) {
    const months = [
        'января',
        'февраля',
        'марта',
        'апреля',
        'мая',
        'июня',
        'июля',
        'августа',
        'сентября',
        'октября',
        'ноября',
        'декабря',
    ];
    const weekdays = [
        'воскресенье',
        'понедельник',
        'вторник',
        'среда',
        'четверг',
        'пятница',
        'суббота',
    ];
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');

    return `Дата: ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()} — это ${weekdays[date.getDay()]}.\nВремя: ${hours}:${minutes}:${seconds}`;
}

console.log(formatDate(new Date()));
