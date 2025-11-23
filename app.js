const questions = [
    {
        questions: "What does HTML stands for ?",
        option: ["HTML", "Hypertext markup progrmming language", "Hyper markup language", "Hypertext Markup Language"],
        answer: "Hypertext Markup Language"
    },
    {
        questions: "How many types of CSS",
        option: ["Internal", "External", "Inline", "All Of Them"],
        answer: "All Of Them"
    },
    {
        questions: "What is JavaScript primarily used for",
        option: ["for styling", "creating dynamic content on web page", "for web structure", "Nothing"],
        answer: "creating dynamic content on web page"
    },
    {
        questions: "What does CSS stand for ?",
        option: ["Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets", "Creative Style Sheets"],
        answer: "Cascading Style Sheets"
    },
    {
        questions: "Which tag is used to define an unordered list in HTML?",
        option: ["<ul>", "<li>", "<ol>", "<list>"],
        answer: "<ul>"
    },
    {
        questions: "Which keyword is used to declare variables in JavaScript?",
        option: ["var", "let", "const", "All Of Them"],
        answer: "All Of Them"
    },
]

let currentQuestion = 0;
let score = 0;


function startQuiz() {
    document.getElementById("welcome").style.display = "none";
    document.getElementById("quiz-container").style.display = "block";
    loadQuestion()
}

function loadQuestion() {
    const questionPara = document.getElementById("question_para");
    const optionsDiv = document.getElementById("options_container");
    // console.log(questionPara ,optionsDiv);

    const currentQuestionObject = questions[currentQuestion]
    optionsDiv.innerHTML = "";
    console.log(currentQuestionObject);

    questionPara.innerText = currentQuestionObject.questions;

    for (let i = 0; i < currentQuestionObject.option.length; i++) {
        console.log(currentQuestionObject.option[i]);
        const input = document.createElement("input");
        input.type = "radio"
        input.name = "option"
        input.value = currentQuestionObject.option[i];


        const label = document.createElement("label");
        label.innerText = currentQuestionObject.option[i];


        optionsDiv.appendChild(input);
        optionsDiv.appendChild(label);
        optionsDiv.appendChild(document.createElement('br'));

    }
    console.log(optionsDiv);
}

function nextQuestion() {
    const selectedOption = document.querySelector('input[name="option"]:checked');

    if (selectedOption.value == questions[currentQuestion].answer) {
        score++;
    }
    console.log("result", score);
    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }

}

function showResult() {
    document.getElementById("result").style.display = 'block';
    document.getElementById("quiz-container").style.display = 'none';

    document.getElementById("score").innerText = `${document.getElementById("userName").value} Your Score is ${score}/${questions.length}`;
}