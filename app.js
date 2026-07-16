// --- Quiz Data ---
const quizData = [
    {
        type: 'choice',
        question: "What does HTML stand for?",
        options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Text Multiple Language", "Hyper Tool Multi Language"],
        correctAnswer: "Hyper Text Markup Language"
    },
    {
        type: 'choice',
        question: "Which language runs in a web browser?",
        options: ["Java", "C", "Python", "JavaScript"],
        correctAnswer: "JavaScript"
    },
    {
        type: 'text',
        question: "Fill in the blank: In CSS, the property used to change the text color of an element is _________.",
        correctAnswer: "color" // text matching is made case-insensitive in the logic
    },
    {
        type: 'choice',
        question: "What does CSS stand for?",
        options: ["Cascading Style Sheets", "Colorful Style Sheets", "Computer Style Sheets", "Creative Style Sheets"],
        correctAnswer: "Cascading Style Sheets"
    }
];

// --- State Variables ---
let currentQuestionIndex = 0;
let score = 0;
let isAnswered = false;

// --- DOM Elements ---
const screens = {
    start: document.getElementById('start-screen'),
    quiz: document.getElementById('quiz-screen'),
    result: document.getElementById('result-screen')
};

const ui = {
    questionText: document.getElementById('question-text'),
    answerOptions: document.getElementById('answer-options'),
    nextBtn: document.getElementById('next-btn'),
    tracker: document.getElementById('question-tracker'),
    score: document.getElementById('score-tracker'),
    progress: document.getElementById('progress'),
    finalScore: document.getElementById('final-score'),
    feedback: document.getElementById('feedback-message')
};

// --- Event Listeners ---
document.getElementById('start-btn').addEventListener('click', startQuiz);
ui.nextBtn.addEventListener('click', handleNextQuestion);
document.getElementById('restart-btn').addEventListener('click', startQuiz);

// --- Core Functions ---

function switchScreen(screenName) {
    Object.values(screens).forEach(screen => screen.classList.remove('active'));
    screens[screenName].classList.add('active');
}

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    switchScreen('quiz');
    loadQuestion();
    updateUI();
}

function loadQuestion() {
    isAnswered = false;
    ui.nextBtn.disabled = true;
    
    const currentQuizData = quizData[currentQuestionIndex];
    ui.questionText.innerText = currentQuizData.question;
    ui.answerOptions.innerHTML = ''; // Clear previous options

    if (currentQuizData.type === 'choice') {
        // Render Multiple Choice Buttons
        currentQuizData.options.forEach(option => {
            const button = document.createElement('button');
            button.innerText = option;
            button.classList.add('option-btn');
            button.addEventListener('click', () => selectAnswerChoice(button, option, currentQuizData.correctAnswer));
            ui.answerOptions.appendChild(button);
        });
    } else if (currentQuizData.type === 'text') {
        // Render Fill-in-the-blank Input
        const input = document.createElement('input');
        input.type = 'text';
        input.classList.add('text-input');
        input.placeholder = "Type your answer here...";
        
        const submitBtn = document.createElement('button');
        submitBtn.innerText = "Submit Answer";
        submitBtn.classList.add('btn', 'primary-btn');
        submitBtn.style.marginTop = '1rem';
        
        submitBtn.addEventListener('click', () => selectAnswerText(input, currentQuizData.correctAnswer));
        
        ui.answerOptions.appendChild(input);
        ui.answerOptions.appendChild(submitBtn);
    }
}

function selectAnswerChoice(selectedButton, selectedAnswer, correctAnswer) {
    if (isAnswered) return; // Prevent multiple selections
    isAnswered = true;

    const buttons = ui.answerOptions.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true); // Lock all buttons

    if (selectedAnswer === correctAnswer) {
        selectedButton.classList.add('correct');
        score++;
    } else {
        selectedButton.classList.add('wrong');
        // Highlight correct answer
        buttons.forEach(btn => {
            if (btn.innerText === correctAnswer) btn.classList.add('correct');
        });
    }

    finalizeAnswer();
}

function selectAnswerText(inputElement, correctAnswer) {
    if (isAnswered) return;
    
    const userAnswer = inputElement.value.trim().toLowerCase();
    if (!userAnswer) return; // Don't allow empty submission

    isAnswered = true;
    inputElement.disabled = true;

    if (userAnswer === correctAnswer.toLowerCase()) {
        inputElement.classList.add('correct');
        score++;
    } else {
        inputElement.classList.add('wrong');
        // Show user what the correct answer was
        const feedback = document.createElement('p');
        feedback.style.color = 'var(--correct-color)';
        feedback.style.marginTop = '1rem';
        feedback.innerText = `Correct answer: ${correctAnswer}`;
        ui.answerOptions.appendChild(feedback);
    }

    // Hide the submit button for the text input to clean up UI
    ui.answerOptions.querySelector('.btn').style.display = 'none';

    finalizeAnswer();
}

function finalizeAnswer() {
    ui.nextBtn.disabled = false;
    updateUI();
}

function handleNextQuestion() {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
        updateUI();
    } else {
        showResults();
    }
}

function updateUI() {
    ui.tracker.innerText = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    ui.score.innerText = `Score: ${score}`;
    
    const progressPercent = ((currentQuestionIndex) / quizData.length) * 100;
    ui.progress.style.width = `${progressPercent}%`;
}

function showResults() {
    switchScreen('result');
    ui.finalScore.innerText = `${score} / ${quizData.length}`;
    
    // Provide dynamic feedback based on score percentage
    const percentage = (score / quizData.length) * 100;
    if (percentage === 100) {
        ui.feedback.innerText = "Perfect! You're a pro.";
    } else if (percentage >= 75) {
        ui.feedback.innerText = "Great job! Almost perfect.";
    } else if (percentage >= 50) {
        ui.feedback.innerText = "Good effort, but room for improvement.";
    } else {
        ui.feedback.innerText = "Keep practicing! You'll get it next time.";
    }
}