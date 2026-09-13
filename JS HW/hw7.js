// Игра «Камень, ножницы, бумага»
function rockPaperScissorsGame() {
    const choices = ['камень', 'ножницы', 'бумага'];
    const userAnswer = prompt('Выберите: камень, ножницы или бумага');

    if (userAnswer === null) {
        return;
    }

    const userChoice = userAnswer.trim().toLowerCase();

    if (!choices.includes(userChoice)) {
        alert('Нужно выбрать: камень, ножницы или бумага');
        return;
    }

    const randomIndex = Math.floor(Math.random() * choices.length);
    const computerChoice = choices[randomIndex];
    let result;

    if (userChoice === computerChoice) {
        result = 'Ничья';
    } else if (
        (userChoice === 'камень' && computerChoice === 'ножницы') ||
        (userChoice === 'ножницы' && computerChoice === 'бумага') ||
        (userChoice === 'бумага' && computerChoice === 'камень')
    ) {
        result = 'Вы победили';
    } else {
        result = 'Вы проиграли';
    }

    alert(
        `Ваш выбор: ${userChoice}\nВыбор компьютера: ${computerChoice}\n${result}`
    );
}

// Задание 1
const people = [
    { name: 'Глеб', age: 29 },
    { name: 'Анна', age: 17 },
    { name: 'Олег', age: 7 },
    { name: 'Оксана', age: 47 },
];

console.log(people.sort((firstPerson, secondPerson) =>
    firstPerson.age - secondPerson.age
));

// Задание 2
function isPositive(number) {
    return number > 0;
}

function isMale(person) {
    return person.gender === 'male';
}

function filter(array, ruleFunction) {
    const result = [];

    for (let i = 0; i < array.length; i++) {
        if (ruleFunction(array[i])) {
            result.push(array[i]);
        }
    }

    return result;
}

console.log(filter([3, -4, 1, 9], isPositive));

const peopleForFilter = [
    { name: 'Глеб', gender: 'male' },
    { name: 'Анна', gender: 'female' },
    { name: 'Олег', gender: 'male' },
    { name: 'Оксана', gender: 'female' },
];

console.log(filter(peopleForFilter, isMale));

// Задание 3
const dateInterval = setInterval(() => {
    console.log(new Date());
}, 3000);

setTimeout(() => {
    clearInterval(dateInterval);
    console.log('30 секунд прошло');
}, 30000);

// Задание 4
{
    function delayForSecond(callback) {
        setTimeout(callback, 1000);
    }

    delayForSecond(function () {
        console.log('Привет, Глеб!');
    });
}

// Задание 5
{
    function delayForSecond(callback) {
        setTimeout(() => {
            console.log('Прошла одна секунда');

            if (callback) {
                callback();
            }
        }, 1000);
    }

    function sayHi(name) {
        console.log(`Привет, ${name}!`);
    }

    delayForSecond(() => sayHi('Глеб'));
}
