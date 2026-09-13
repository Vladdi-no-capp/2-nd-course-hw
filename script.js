"use strict";

function guessNumberGame() {
  const secretNumber = Math.floor(Math.random() * 100) + 1;

  while (true) {
    const answer = prompt("Угадайте число от 1 до 100");

    if (answer === null) {
      return;
    }

    const trimmedAnswer = answer.trim();
    const userNumber = Number(trimmedAnswer);

    if (
      trimmedAnswer === "" ||
      !Number.isInteger(userNumber) ||
      userNumber < 1 ||
      userNumber > 100
    ) {
      alert("Введите целое число от 1 до 100.");
    } else if (userNumber < secretNumber) {
      alert("Загаданное число больше.");
    } else if (userNumber > secretNumber) {
      alert("Загаданное число меньше.");
    } else {
      alert(`Поздравляем! Вы угадали число ${secretNumber}.`);
      return;
    }
  }
}

function simpleArithmeticGame() {
  const operations = ["+", "−", "×", "÷"];
  const operation = operations[Math.floor(Math.random() * operations.length)];
  let firstNumber = Math.floor(Math.random() * 10) + 1;
  const secondNumber = Math.floor(Math.random() * 10) + 1;
  let correctAnswer;

  switch (operation) {
    case "+":
      correctAnswer = firstNumber + secondNumber;
      break;
    case "−":
      correctAnswer = firstNumber - secondNumber;
      break;
    case "×":
      correctAnswer = firstNumber * secondNumber;
      break;
    case "÷": {
      const quotient = Math.floor(Math.random() * 10) + 1;
      firstNumber = secondNumber * quotient;
      correctAnswer = quotient;
      break;
    }
    default:
      return;
  }

  const answer = prompt(`${firstNumber} ${operation} ${secondNumber} = ?`);

  if (answer === null) {
    return;
  }

  const trimmedAnswer = answer.trim().replace(",", ".");
  const userAnswer = Number(trimmedAnswer);

  if (trimmedAnswer === "" || !Number.isFinite(userAnswer)) {
    alert("Ответ должен быть числом.");
  } else if (userAnswer === correctAnswer) {
    alert("Правильно!");
  } else {
    alert(`Неправильно. Верный ответ: ${correctAnswer}.`);
  }
}

function reverseTextGame() {
  const text = prompt("Введите текст, который нужно перевернуть");

  if (text === null) {
    return;
  }

  alert(`Перевёрнутый текст: ${Array.from(text).reverse().join("")}`);
}

function rockPaperScissorsGame() {
  const choices = ["камень", "ножницы", "бумага"];
  const answer = prompt("Выберите: камень, ножницы или бумага");

  if (answer === null) {
    return;
  }

  const userChoice = answer.trim().toLowerCase().replace("ё", "е");

  if (!choices.includes(userChoice)) {
    alert("Введите один из вариантов: камень, ножницы или бумага.");
    return;
  }

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  const winningPairs = {
    камень: "ножницы",
    ножницы: "бумага",
    бумага: "камень",
  };

  let result = "Ничья!";

  if (winningPairs[userChoice] === computerChoice) {
    result = "Вы победили!";
  } else if (userChoice !== computerChoice) {
    result = "Компьютер победил.";
  }

  alert(`Ваш выбор: ${userChoice}.\nВыбор компьютера: ${computerChoice}.\n${result}`);
}

function quizGame() {
  const questions = [
    {
      text: "Какая планета ближе всего к Солнцу?",
      answers: ["Венера", "Меркурий", "Марс"],
      correctAnswer: 2,
    },
    {
      text: "Сколько дней в високосном году?",
      answers: ["365", "366", "364"],
      correctAnswer: 2,
    },
    {
      text: "Какой язык выполняется прямо в браузере?",
      answers: ["Python", "JavaScript", "C++"],
      correctAnswer: 2,
    },
  ];

  let score = 0;

  for (let index = 0; index < questions.length; index += 1) {
    const question = questions[index];
    const answerList = question.answers
      .map((answer, answerIndex) => `${answerIndex + 1}) ${answer}`)
      .join("\n");
    const answer = prompt(
      `Вопрос ${index + 1} из ${questions.length}:\n${question.text}\n\n${answerList}\n\nВведите номер ответа (1–3)`
    );

    if (answer === null) {
      alert(`Викторина завершена. Правильных ответов: ${score} из ${index}.`);
      return;
    }

    if (Number(answer.trim()) === question.correctAnswer) {
      score += 1;
    }
  }

  alert(`Викторина окончена! Правильных ответов: ${score} из ${questions.length}.`);
}

function randomColorGame() {
  const randomColor = `#${Math.floor(Math.random() * 0x1000000)
    .toString(16)
    .padStart(6, "0")}`;

  document.documentElement.style.setProperty("--page-background", randomColor);
}

const games = {
  "guess-number": guessNumberGame,
  arithmetic: simpleArithmeticGame,
  "reverse-text": reverseTextGame,
  "rock-paper-scissors": rockPaperScissorsGame,
  quiz: quizGame,
  "random-color": randomColorGame,
};

document.addEventListener("click", (event) => {
  const gameButton = event.target.closest("[data-game]");

  if (!gameButton) {
    return;
  }

  games[gameButton.dataset.game]();
});
