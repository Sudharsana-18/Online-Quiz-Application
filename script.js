
const questions = [
    {
        question: "Which language is used for web development?",
        options: ["HTML", "Java", "C", "Python"],
        answer: "HTML"
    },
    {
        question: "Which language is used for styling webpages?",
        options: ["Java", "CSS", "C++", "SQL"],
        answer: "CSS"
    },
    {
        question: "Which language adds interactivity to webpages?",
        options: ["HTML", "SQL", "JavaScript", "C"],
        answer: "JavaScript"
    },
    {
        question: "Which company developed Java?",
        options: ["Google", "Apple", "Sun Microsystems", "Meta"],
        answer: "Sun Microsystems"
    },
    {
        question: "Which database language is used to retrieve data?",
        options: ["HTML", "SQL", "CSS", "JavaScript"],
        answer: "SQL"
    }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswer = "";

function startQuiz() {
    document.getElementById("startBtn").style.display = "none";
    document.getElementById("quizBox").style.display = "block";
    showQuestion();
}

function showQuestion() {
    selectedAnswer = "";

    let q = questions[currentQuestion];

    document.getElementById("question").innerText =
        q.question;

    let optionsHTML = "";

    q.options.forEach(option => {
        optionsHTML += `
            <div class="option"
                 onclick="selectOption(this, '${option}')">
                ${option}
            </div>
        `;
    });

    document.getElementById("options").innerHTML =
        optionsHTML;
}

function selectOption(element, answer) {
    selectedAnswer = answer;

    document.querySelectorAll(".option").forEach(option => {
        option.classList.remove("selected");
    });

    element.classList.add("selected");
}

function nextQuestion() {

    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    if (selectedAnswer === questions[currentQuestion].answer) {
        score++;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    document.getElementById("quizBox").style.display = "none";
    document.getElementById("resultBox").style.display = "block";

    document.getElementById("score").innerText =
        "Your Score: " + score + "/" + questions.length;
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    selectedAnswer = "";

    document.getElementById("resultBox").style.display = "none";
    document.getElementById("quizBox").style.display = "block";

    showQuestion();
}
