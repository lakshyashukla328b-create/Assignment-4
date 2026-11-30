// ============================================================
// JavaScript Console Quiz Game
// Run: open browser console (F12 -> Console), paste this whole
// file and press Enter. Answer each prompt() and read the alert().
// ============================================================

// 1) Quiz questions array: each item is an object with question, options, answer and hint
const quizQuestions = [
  { question: "What is the capital of France?",
    options: ["Berlin", "Paris", "Madrid", "Rome"],
    answer: "paris", hint: "It is home to the Eiffel Tower." },
  { question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Jupiter", "Mars", "Saturn"],
    answer: "mars", hint: "Named after the Roman god of war." },
  { question: "What is 5 + 7?",
    options: ["10", "11", "12", "13"],
    answer: "12", hint: "Think of a dozen." },
  { question: "Which language is used for web development (adds behaviour to web pages)?",
    options: ["Python", "JavaScript", "C", "Java"],
    answer: "javascript", hint: "It runs inside your browser." },
  { question: "What does CSS stand for?",
    options: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
    answer: "cascading style sheets", hint: "The first word describes how styles flow down." },
  { question: "Which HTML tag is used to create a hyperlink?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    answer: "<a>", hint: "It is a single letter, short for 'anchor'." },
  { question: "Which keyword declares a variable that cannot be reassigned in JavaScript?",
    options: ["var", "let", "const", "static"],
    answer: "const", hint: "Short for 'constant'." },
  { question: "How many days are there in a leap year?",
    options: ["365", "366", "364", "360"],
    answer: "366", hint: "One more than a normal year." },
  { question: "Which method converts a string to lowercase in JavaScript?",
    options: ["toLowerCase()", "lower()", "toLower()", "small()"],
    answer: "tolowercase()", hint: "It starts with 'to' and uses camelCase." },
  { question: "Who developed the JavaScript language?",
    options: ["Brendan Eich", "Linus Torvalds", "Guido van Rossum", "James Gosling"],
    answer: "brendan eich", hint: "He created it in just 10 days in 1995." }
];

const QUESTION_TIME_LIMIT = 30; // seconds allowed for each question

// 2) Helper: convert a typed answer into the stored answer
//    (lets the user type a letter A-D, the option number, or the full text)
function normalize(input, options) {
  const text = input.toLowerCase().trim();            // toLowerCase() + trim()
  const letterIndex = ["a", "b", "c", "d"].indexOf(text);
  if (letterIndex !== -1 && options[letterIndex]) {
    return options[letterIndex].toLowerCase().trim();
  }
  return text;
}

// 3) Helper: message based on the final percentage
function getScoreMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) return "Perfect score! Excellent work!";
  if (percent >= 70)   return "Great job! You know your stuff.";
  if (percent >= 40)   return "Good effort. Keep practising!";
  return "Don't give up. Try again!";
}

// 4) Helper: save and read the high score using localStorage
function updateHighScore(score) {
  let best = 0;
  try {
    best = Number(localStorage.getItem("quizHighScore")) || 0;
    if (score > best) {
      best = score;
      localStorage.setItem("quizHighScore", best);
    }
  } catch (e) { /* localStorage not available: ignore */ }
  return best;
}

// 5) Main function: runs the whole quiz
function runQuiz() {
  let score = 0;                                       // Score initialization

  // Loop through every question
  for (let i = 0; i < quizQuestions.length; i++) {
    const current = quizQuestions[i];

    // Build the multiple-choice text
    const letters = ["A", "B", "C", "D"];
    let questionText = `Q${i + 1} of ${quizQuestions.length}: ${current.question}\n\n`;
    current.options.forEach((opt, index) => {
      questionText += `${letters[index]}) ${opt}\n`;
    });
    questionText += `\n(Type the letter or the answer. Time limit: ${QUESTION_TIME_LIMIT}s)`;

    // Ask the question and time how long it takes
    const startTime = Date.now();
    const userAnswer = prompt(questionText);
    const secondsTaken = (Date.now() - startTime) / 1000;

    // Cancel pressed: stop the quiz early
    if (userAnswer === null) {
      alert("Quiz cancelled.");
      break;
    }

    // Time limit exceeded: counts as wrong
    if (secondsTaken > QUESTION_TIME_LIMIT) {
      alert(`Time's up! You took ${secondsTaken.toFixed(1)}s.\nThe correct answer is: ${current.answer}`);
      continue;
    }

    // Check the answer (case-insensitive and trimmed)
    if (normalize(userAnswer, current.options) === current.answer.toLowerCase().trim()) {
      score++;
      alert("Correct! Your score: " + score);
    } else {
      alert(`Wrong!\nHint: ${current.hint}\nThe correct answer is: ${current.answer}`);
    }
  }

  // Final score, message and high score
  const total = quizQuestions.length;
  const best = updateHighScore(score);
  alert(`Quiz Over!\nYour final score is ${score} out of ${total}.\n${getScoreMessage(score, total)}\nHigh score: ${best}`);
  console.log(`Final score: ${score}/${total} | High score: ${best}`);

  // Restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  } else {
    console.log("Thanks for playing! Type runQuiz() to play again.");
  }
}

// Start the game
runQuiz();