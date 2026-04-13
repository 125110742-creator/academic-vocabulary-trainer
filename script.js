// ===== QUIZ DATA =====

// Each object holds one question:
//   word       — the vocabulary term being quizzed
//   correct    — the right definition
//   wrong      — an array of three plausible but incorrect definitions

const questions = [
    {
        word: "Analyse",
        correct: "To examine something in detail to understand or explain it",
        wrong: [
            "To summarise something briefly",
            "To predict future outcomes based on data",
            "To present findings to an audience"
        ]
    },
    {
        word: "Synthesise",
        correct: "To combine different ideas or sources into a connected whole",
        wrong: [
            "To break a complex idea into smaller parts",
            "To evaluate the strengths of an argument",
            "To remove unnecessary details from a text"
        ]
    },
    {
        word: "Empirical",
        correct: "Based on observation or experience rather than theory",
        wrong: [
            "Based on personal opinion rather than evidence",
            "Relating to mathematical proof and logic",
            "Derived from historical records and archives"
        ]
    },
    {
        word: "Mitigate",
        correct: "To make something less severe or serious",
        wrong: [
            "To completely eliminate a problem",
            "To investigate the cause of an issue",
            "To make a situation more complex"
        ]
    },
    {
        word: "Implicit",
        correct: "Suggested or understood without being directly stated",
        wrong: [
            "Clearly and openly expressed",
            "Difficult to remember or recall",
            "Written in formal academic language"
        ]
    },
    {
        word: "Coherent",
        correct: "Logical, consistent, and easy to follow",
        wrong: [
            "Highly creative and original",
            "Filled with technical terminology",
            "Difficult to read without background knowledge"
        ]
    },
    {
        word: "Pragmatic",
        correct: "Focused on practical results rather than theory or ideals",
        wrong: [
            "Guided by strong moral principles",
            "Concerned with abstract philosophical ideas",
            "Driven by emotional responses to problems"
        ]
    },
    {
        word: "Ambiguous",
        correct: "Open to more than one interpretation; unclear in meaning",
        wrong: [
            "Completely false or misleading",
            "Extremely precise and well defined",
            "Intentionally controversial or provocative"
        ]
    }
];


// ===== STATE VARIABLES =====

let currentQuestionIndex = 0;   // Which question we're on (starts at 0)
let score = 0;                  // How many correct answers so far
let hasAnswered = false;        // NEW: prevents multiple clicks per question


// ===== CONNECTING TO THE HTML =====

const wordDisplay = document.getElementById("word-display");
const optionsContainer = document.getElementById("options-container");
const scoreDisplay = document.getElementById("score-display");
const feedbackDisplay = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const quizSection = document.getElementById("quiz-section");
const resultSection = document.getElementById("result-section");
const finalScore = document.getElementById("final-score");
const restartBtn = document.getElementById("restart-btn");


// ===== HELPER FUNCTION: SHUFFLE =====

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}


// ===== DISPLAY FUNCTION =====

function displayQuestion() {

    // 1. Get the current question
    const currentQuestion = questions[currentQuestionIndex];

    // 2. Show the word
    wordDisplay.textContent = currentQuestion.word;

    // 3. Combine and shuffle all options
    const allOptions = [currentQuestion.correct, ...currentQuestion.wrong];
    shuffleArray(allOptions);

    // 4. Clear old buttons
    optionsContainer.innerHTML = "";

    // 5. Create new buttons with click behaviour
    allOptions.forEach(function (optionText) {
        const button = document.createElement("button");
        button.textContent = optionText;
        button.classList.add("option-btn");

        // NEW: attach a click handler to each button
        button.addEventListener("click", function () {
            checkAnswer(optionText, button);
        });

        optionsContainer.appendChild(button);
    });

    // 6. Clear feedback and reset state
    feedbackDisplay.textContent = "";
    hasAnswered = false;

    // 7. Hide the Next button until the user answers
    nextBtn.style.display = "none";

    // 8. Update score display
    scoreDisplay.textContent = "Score: " + score + " / " + questions.length;
}


// ===== NEW: ANSWER CHECKING =====

function checkAnswer(selectedText, selectedButton) {

    // If the user already answered this question, do nothing
    if (hasAnswered) {
        return;
    }

    // Lock this question so no more clicks are processed
    hasAnswered = true;

    // Get the correct answer for the current question
    const correctAnswer = questions[currentQuestionIndex].correct;

    // Compare what was clicked to the correct answer
    if (selectedText === correctAnswer) {

        // Correct: update score, style the button green, show feedback
        score++;
        selectedButton.classList.add("correct");
        feedbackDisplay.textContent = "Correct!";
        feedbackDisplay.style.color = "#27ae60";

    } else {

        // Incorrect: style the clicked button red, show feedback
        selectedButton.classList.add("incorrect");
        feedbackDisplay.textContent = "Incorrect. The correct answer is shown in green.";
        feedbackDisplay.style.color = "#e74c3c";

        // Also highlight the correct answer so the user can learn from it
        const allButtons = optionsContainer.querySelectorAll(".option-btn");
        allButtons.forEach(function (btn) {
            if (btn.textContent === correctAnswer) {
                btn.classList.add("correct");
            }
        });
    }

    // Disable all buttons visually (click is already blocked by hasAnswered)
    const allButtons = optionsContainer.querySelectorAll(".option-btn");
    allButtons.forEach(function (btn) {
        btn.classList.add("disabled");
    });

    // Update the score display immediately
    scoreDisplay.textContent = "Score: " + score + " / " + questions.length;

    // Show the Next button so the user can continue
    nextBtn.style.display = "inline-block";
}


// ===== NEW: NEXT BUTTON HANDLER =====

nextBtn.addEventListener("click", function () {

    // Move to the next question
    currentQuestionIndex++;

    // If there are more questions, show the next one
    if (currentQuestionIndex < questions.length) {
        displayQuestion();
    } else {
        // Quiz is over — hide the quiz, show the results
        showResults();
    }
});


// ===== SHOW RESULTS =====

function showResults() {

    // Hide the quiz section
    quizSection.style.display = "none";

    // Show the result section (was hidden by CSS)
    resultSection.style.display = "block";

    // Display the final score message
    finalScore.textContent = "You scored " + score + " out of " + questions.length;
}


// ===== RESTART HANDLER =====

restartBtn.addEventListener("click", function () {

    // Reset state back to the beginning
    currentQuestionIndex = 0;
    score = 0;
    hasAnswered = false;

    // Hide the result section
    resultSection.style.display = "none";

    // Show the quiz section again
    quizSection.style.display = "block";

    // Display the first question
    displayQuestion();
});


// ===== START THE QUIZ =====

displayQuestion();