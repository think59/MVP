const quizData = [
    {
        question: "Welches ist das schnellste Landtier der Welt?",
        answers: ["Gepard", "Löwe", "Antilope", "Strauß"],
        correct: 0
    },
    {
        question: "Wie viele Herzen hat ein Oktopus?",
        answers: ["1", "2", "3", "4"],
        correct: 2
    },
    {
        question: "Welches Tier schläft im Stehen?",
        answers: ["Kuh", "Pferd", "Giraffe", "Elefant"],
        correct: 1
    },
    {
        question: "Was ist das größte Tier der Welt?",
        answers: ["Elefant", "Blauwal", "Giraffe", "Weißer Hai"],
        correct: 1
    },
    {
        question: "Wie nennt man eine Gruppe von Löwen?",
        answers: ["Herde", "Rudel", "Schwarm", "Kolonie"],
        correct: 1
    },
    {
        question: "Welches Tier kann seinen Kopf um 270 Grad drehen?",
        answers: ["Adler", "Eule", "Falke", "Papagei"],
        correct: 1
    },
    {
        question: "Wie lange ist die Schwangerschaft bei einem Elefanten?",
        answers: ["9 Monate", "12 Monate", "18 Monate", "22 Monate"],
        correct: 3
    },
    {
        question: "Welches Tier hat die längste Zunge im Verhältnis zu seiner Körpergröße?",
        answers: ["Giraffe", "Ameisenbär", "Chamäleon", "Kolibri"],
        correct: 2
    },
    {
        question: "Wie viele Beine hat eine Spinne?",
        answers: ["6", "8", "10", "12"],
        correct: 1
    },
    {
        question: "Welches Tier kann nicht rückwärts laufen?",
        answers: ["Pferd", "Känguru", "Hund", "Katze"],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById('question');
const answersElement = document.getElementById('answers');
const nextBtn = document.getElementById('next-btn');
const questionNumberElement = document.getElementById('question-number');
const scoreElement = document.getElementById('score');
const progressElement = document.getElementById('progress');
const questionContainer = document.getElementById('question-container');
const resultContainer = document.getElementById('result-container');
const finalScoreElement = document.getElementById('final-score');
const resultMessageElement = document.getElementById('result-message');
const restartBtn = document.getElementById('restart-btn');

function loadQuestion() {
    answered = false;
    nextBtn.style.display = 'none';

    const currentQuizData = quizData[currentQuestion];
    questionElement.textContent = currentQuizData.question;
    questionNumberElement.textContent = `Frage ${currentQuestion + 1}/${quizData.length}`;
    scoreElement.textContent = `Punkte: ${score}`;

    const progress = ((currentQuestion + 1) / quizData.length) * 100;
    progressElement.style.width = `${progress}%`;

    answersElement.innerHTML = '';
    currentQuizData.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.textContent = answer;
        button.classList.add('answer-btn');
        button.addEventListener('click', () => selectAnswer(index));
        answersElement.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;
    const currentQuizData = quizData[currentQuestion];
    const answerButtons = document.querySelectorAll('.answer-btn');

    answerButtons.forEach((button, index) => {
        button.disabled = true;
        if (index === currentQuizData.correct) {
            button.classList.add('correct');
        }
        if (index === selectedIndex && selectedIndex !== currentQuizData.correct) {
            button.classList.add('wrong');
        }
    });

    if (selectedIndex === currentQuizData.correct) {
        score++;
        scoreElement.textContent = `Punkte: ${score}`;
    }

    nextBtn.style.display = 'block';
}

function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    questionContainer.style.display = 'none';
    resultContainer.style.display = 'block';

    finalScoreElement.textContent = score;

    let message = '';
    const percentage = (score / quizData.length) * 100;

    if (percentage === 100) {
        message = '🏆 Perfekt! Du bist ein wahrer Tier-Experte!';
    } else if (percentage >= 80) {
        message = '🌟 Großartig! Du kennst dich sehr gut aus!';
    } else if (percentage >= 60) {
        message = '👍 Gut gemacht! Du hast ein solides Wissen über Tiere!';
    } else if (percentage >= 40) {
        message = '📚 Nicht schlecht! Mit etwas mehr Übung wirst du noch besser!';
    } else {
        message = '💪 Versuch es nochmal! Du kannst das!';
    }

    resultMessageElement.textContent = message;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    questionContainer.style.display = 'block';
    resultContainer.style.display = 'none';
    loadQuestion();
}

nextBtn.addEventListener('click', nextQuestion);
restartBtn.addEventListener('click', restartQuiz);

loadQuestion();
