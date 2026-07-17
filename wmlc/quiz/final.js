// =====================================
// WMLC Quiz Engine v1.0
// =====================================

let moduleId = 999;

let questions = [];
let selectedQuestions = [];

let currentQuestion = 0;
let userAnswers = [];

let score = 0;

// =====================================
// INIT
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    initializeQuiz
);

async function initializeQuiz() {

    moduleId = 999;

    const title =
        document.getElementById(
            "quizTitle"
        );

    if(title){

        title.innerText =
            `Module ${moduleId} Quiz`;

    }

    let numberOfQuestions = 30;

    await startQuiz(
        moduleId,
        numberOfQuestions
    );

}

// =====================================
// LOAD QUIZ
// =====================================

async function startQuiz(
    moduleId,
    numberOfQuestions
){

    try{

        const response =
            await fetch(
                "../data/soal_kuis_awan.json"
            );

        const data =
            await response.json();

        const allQuestions =
            assignModule(data);

        questions = allQuestions;

        questions =
            shuffleArray(questions);

        selectedQuestions =
            questions
            .slice(0, numberOfQuestions)
            .map(shuffleOptions);

        if(
            selectedQuestions.length === 0
        ){

            document.getElementById(
                "quizContainer"
            ).innerHTML = `
                <div class="alert alert-danger">
                    No questions found for this module.
                </div>
            `;

            return;

        }

        renderQuestion();

    }
    catch(error){

        console.error(error);

        document.getElementById(
            "quizContainer"
        ).innerHTML = `
            <div class="alert alert-danger">
                Failed to load quiz data.
            </div>
        `;

    }

}

// =====================================
// ASSIGN MODULE
// =====================================

function assignModule(data){

    return data.map(q=>{

        if(q.id <= 10){

            q.module = 1;

        }
        else if(q.id <= 25){

            q.module = 2;

        }
        else{

            q.module = 3;

        }

        return q;

    });

}

// =====================================
// SHUFFLE
// =====================================

function shuffleArray(array){

    let arr = [...array];

    for(
        let i = arr.length - 1;
        i > 0;
        i--
    ){

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [arr[i], arr[j]] =
        [arr[j], arr[i]];

    }

    return arr;

}

// =====================================
// SHUFFLE OPTIONS
// =====================================

function shuffleOptions(question){

    const options =
        question.options.map(
            (text,index)=>({
                text,
                original:index
            })
        );

    for(
        let i = options.length - 1;
        i > 0;
        i--
    ){

        const j =
            Math.floor(
                Math.random()*(i+1)
            );

        [options[i],options[j]] =
        [options[j],options[i]];

    }

    const newCorrect =
        options.findIndex(
            item =>
            item.original === question.correct
        );

    return {

        ...question,

        options:
            options.map(
                item=>item.text
            ),

        correct:newCorrect

    };

}

// =====================================
// RENDER QUESTION
// =====================================

function renderQuestion(){

    updateProgress();

    const q =
        selectedQuestions[
            currentQuestion
        ];

    let html = `

    <div class="card shadow">

    <div class="card-body">

    <h5>

    Question
    ${currentQuestion + 1}
    of
    ${selectedQuestions.length}

    </h5>

    <hr>

    <p class="lead">

    ${q.question}

    </p>

    `;

    q.options.forEach(
        (option,index)=>{

            const checked =
                userAnswers[
                    currentQuestion
                ] === index
                ? "checked"
                : "";

            html += `

            <div class="form-check mb-3">

            <input
            class="form-check-input"
            type="radio"
            name="answer"
            value="${index}"
            ${checked}>

            <label
            class="form-check-label">

            ${option}

            </label>

            </div>

            `;

        }
    );

    html += `

    <div class="mt-4">

    <button
    class="btn btn-outline-secondary me-2"
    onclick="previousQuestion()">

    Previous

    </button>

    <button
    class="btn btn-primary"
    onclick="submitAnswer()">

    ${
        currentQuestion ===
        selectedQuestions.length - 1
        ? "Finish Quiz"
        : "Next"
    }

    </button>

    </div>

    </div>

    </div>

    `;

    document.getElementById(
        "quizContainer"
    ).innerHTML = html;

}

// =====================================
// SAVE ANSWER
// =====================================

function submitAnswer(){

    const selected =
        document.querySelector(
            'input[name="answer"]:checked'
        );

    if(!selected){

        alert(
            "Please select an answer."
        );

        return;

    }

    userAnswers[
        currentQuestion
    ] =
    parseInt(
        selected.value
    );

    if(
        currentQuestion ===
        selectedQuestions.length - 1
    ){

        finishQuiz();

        return;

    }

    currentQuestion++;

    renderQuestion();

}

// =====================================
// PREVIOUS
// =====================================

function previousQuestion(){

    if(currentQuestion > 0){

        currentQuestion--;

        renderQuestion();

    }

}

// =====================================
// PROGRESS BAR
// =====================================

function updateProgress(){

    const percent =
    Math.round(

        (
            currentQuestion
            /
            selectedQuestions.length
        ) * 100

    );

    const bar =
        document.getElementById(
            "quizProgress"
        );

    if(bar){

        bar.style.width =
            percent + "%";

        bar.innerText =
            percent + "%";

    }

}

// =====================================
// XP
// =====================================

function addXP(points){

    let xp =
        parseInt(
            localStorage.getItem(
                "xp"
            )
        ) || 0;

    xp += points;

    localStorage.setItem(
        "xp",
        xp
    );

}

// =====================================
// FINISH QUIZ
// =====================================

function finishQuiz(){

    score = 0;

    selectedQuestions.forEach(
        (question,index)=>{

            if(
                userAnswers[index] ===
                question.correct
            ){

                score++;

            }

        }
    );

    const finalScore =
        Math.round(

            (
                score /
                selectedQuestions.length
            ) * 100

        );

    const passed =
        finalScore >= 70;

    let grade = "";

    if(finalScore >= 90){

        grade = "Excellent";

    }
    else if(finalScore >= 80){

        grade = "Very Good";

    }
    else if(finalScore >= 70){

        grade = "Pass";

    }
    else{

        grade =
        "Needs Improvement";

    }

    localStorage.setItem(
        `quiz${moduleId}_score`,
        finalScore
    );

    localStorage.setItem(
        `quiz${moduleId}_completed_at`,
        new Date().toISOString()
    );

    if(passed){

        localStorage.setItem(
            `quiz${moduleId}_passed`,
            true
        );

        addXP(50);

        if(finalScore >= 80){

            addXP(50);

        }
        localStorage.setItem(
            "final_passed",
        true
        );
    }

    showResults(
    finalScore,
    grade,
    passed
    );

}

function showResults(
    finalScore,
    grade,
    passed
){

    document.getElementById(
        "quizContainer"
    ).innerHTML = `

    <div class="card shadow">

        <div class="card-body text-center p-5">

            <h2>

                Quiz Completed

            </h2>

            <h1 class="display-1">

                ${finalScore}

            </h1>

            <h3>

                ${grade}

            </h3>

            <p class="mt-3">

                ${
                    passed
                    ? "✅ Status: PASSED"
                    : "❌ Status: NOT PASSED"
                }

            </p>

            <hr>

            <p>

                Correct Answers:
                ${score}
                /
                ${selectedQuestions.length}

            </p>

            <div class="mt-4">

                <button
                    class="btn btn-info me-2"
                    onclick="showReview()">

                    Review Answers

                </button>

                <a
                    href="javascript:location.reload()"
                    class="btn btn-success me-2">

                    Retry Quiz

                </a>

                <a
                    href="../dashboard.html"
                    class="btn btn-primary">

                    Back to Dashboard

                </a>
                
                ${
                passed
                ?
                `
                <button
                class="btn btn-success me-2"
                onclick="generateCertificate()">

                Download Certificate

                </button>
                `
                :
                ""
                }
            </div>

        </div>
        
    </div>
    `;

}

function showReview(){

    let html = `

    <div class="card shadow">

        <div class="card-body">

            <h2 class="mb-4">

                Quiz Review

            </h2>

    `;

    selectedQuestions.forEach(
        (question,index)=>{

            const userAnswer =
                userAnswers[index];

            const isCorrect =
                userAnswer ===
                question.correct;

            html += `

            <div class="card mb-4">

                <div class="card-body">

                    <h5>

                        Question
                        ${index + 1}

                    </h5>

                    <p>

                        ${question.question}

                    </p>

                    <p>

                        ${
                            isCorrect
                            ? "✅ Correct"
                            : "❌ Incorrect"
                        }

                    </p>

                    <hr>

                    <p>

                        <strong>
                        Your Answer:
                        </strong>

                        ${
                            userAnswer !== undefined
                            ? question.options[userAnswer]
                            : "-"
                        }

                    </p>

                    <p>

                        <strong>
                        Correct Answer:
                        </strong>

                        ${
                            question.options[
                                question.correct
                            ]
                        }

                    </p>

                    <p>

                        <strong>
                        Explanation:
                        </strong>

                        ${
                            question.explanation ||
                            "-"
                        }

                    </p>

                </div>

            </div>

            `;

        }
    );

    html += `

        <div class="text-center">

            <button
                class="btn btn-secondary"
                onclick="returnToResults()">

                Back to Results

            </button>

        </div>

    </div>

    </div>

    `;

    document.getElementById(
        "quizContainer"
    ).innerHTML = html;

}

function returnToResults(){

    const finalScore =
        parseInt(
            localStorage.getItem(
                `quiz${moduleId}_score`
            )
        ) || 0;

    const passed =
        finalScore >= 70;

    let grade = "";

    if(finalScore >= 90){

        grade = "Excellent";

    }
    else if(finalScore >= 80){

        grade = "Very Good";

    }
    else if(finalScore >= 70){

        grade = "Pass";

    }
    else{

        grade = "Needs Improvement";

    }

    showResults(
        finalScore,
        grade,
        passed
    );

}

// =====================================
// UNLOCK MODULE
// =====================================

function unlockNextModule(){

    if(moduleId === 1){

        localStorage.setItem(
            "module2_unlocked",
            true
        );

    }

    if(moduleId === 2){

        localStorage.setItem(
            "module3_unlocked",
            true
        );

    }

    if(moduleId === 3){

        localStorage.setItem(
            "final_unlocked",
            true
        );

    }

}

function generateCertificate(){

    alert(
        "Certificate feature will be added in near future"
    );

}