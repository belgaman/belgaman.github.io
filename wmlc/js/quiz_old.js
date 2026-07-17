let questions = [];
let selectedQuestions = [];

let currentQuestion = 0;
let score = 0;
let xp = 0;

let moduleId = 1;

async function startQuiz(modId, numberOfQuestions) {

    moduleId = modId;

    try {

        const response =
            await fetch("../data/soal_kuis_awan.json");

        let data =
            await response.json();

        data = assignModule(data);

        questions =
            data.filter(
                q => q.module === moduleId
            );

        questions =
            shuffleArray(questions);

        selectedQuestions =
            questions.slice(
                0,
                numberOfQuestions
            );

        currentQuestion = 0;
        score = 0;

        renderQuestion();

    }

    catch(error) {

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

function assignModule(data) {

    return data.map(q => {

        if(q.id >= 1 && q.id <= 10){

            q.module = 1;

        }
        else if(q.id >= 11 && q.id <= 25){

            q.module = 2;

        }
        else if(q.id >= 26 && q.id <= 35){

            q.module = 3;

        }

        return q;

    });

}

function shuffleArray(array){

    let shuffled =
        [...array];

    for(
        let i = shuffled.length - 1;
        i > 0;
        i--
    ){

        const j =
            Math.floor(
                Math.random() * (i + 1)
            );

        [shuffled[i], shuffled[j]] =
        [shuffled[j], shuffled[i]];

    }

    return shuffled;

}

function renderQuestion(){

    updateProgress();

    const q =
        selectedQuestions[currentQuestion];

    let html = `

        <div class="card shadow-sm">

            <div class="card-body">

                <h5 class="mb-4">

                    Question
                    ${currentQuestion + 1}
                    /
                    ${selectedQuestions.length}

                </h5>

                <p class="lead">
                    ${q.question}
                </p>

    `;

    q.options.forEach((option,index)=>{

        html += `

            <div class="form-check mb-3">

                <input
                    class="form-check-input"
                    type="radio"
                    name="answer"
                    id="answer${index}"
                    value="${index}">

                <label
                    class="form-check-label"
                    for="answer${index}">

                    ${option}

                </label>

            </div>

        `;

    });

    html += `

            <button
                class="btn btn-primary mt-3"
                onclick="submitAnswer()">

                Submit Answer

            </button>

        </div>

    </div>

    `;

    document.getElementById(
        "quizContainer"
    ).innerHTML = html;

}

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

    const answer =
        parseInt(
            selected.value
        );

    const q =
        selectedQuestions[currentQuestion];

    const correct =
        parseInt(q.correct);

    if(answer === correct){

        score++;

        addXP(5);

        showFeedback(
            true,
            q
        );

    }
    else{

        showFeedback(
            false,
            q
        );

    }

}

function showFeedback(isCorrect,q){

    let html = "";

    if(isCorrect){

        html = `

            <div class="alert alert-success">

                <h5>
                    ✅ Correct
                </h5>

                <p>
                    ${q.explanation || ""}
                </p>

                <p>
                    +5 XP
                </p>

            </div>

        `;

    }
    else{

        html = `

            <div class="alert alert-danger">

                <h5>
                    ❌ Incorrect
                </h5>

                <p>

                    Correct Answer:

                    <strong>

                    ${q.options[q.correct]}

                    </strong>

                </p>

                <p>

                    ${q.explanation || ""}

                </p>

            </div>

        `;

    }

    html += `

        <button
            class="btn btn-success"
            onclick="nextQuestion()">

            Continue

        </button>

    `;

    document.getElementById(
        "quizContainer"
    ).innerHTML = html;

}

function nextQuestion(){

    currentQuestion++;

    if(
       currentQuestion >=
       selectedQuestions.length
    ){

        finishQuiz();

        return;

    }

    renderQuestion();

}

function updateProgress(){

    const percent = Math.round(

        (
            currentQuestion /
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

function addXP(points){

    let currentXP =
        parseInt(
            localStorage.getItem("xp")
        ) || 0;

    currentXP += points;

    localStorage.setItem(
        "xp",
        currentXP
    );

}

function finishQuiz(){

    const percentage = Math.round(

        (
            score /
            selectedQuestions.length
        ) * 100

    );

    localStorage.setItem(
        `quiz${moduleId}_score`,
        percentage
    );

    if(percentage >= 70){

        localStorage.setItem(
            `quiz${moduleId}_passed`,
            true
        );

    }

    updateBadge();

    document.getElementById(
        "quizContainer"
    ).innerHTML = `

        <div class="card">

            <div class="card-body text-center">

                <h2>
                    Quiz Completed
                </h2>

                <h3>

                    Score:
                    ${percentage}

                </h3>

                <p>

                    Correct:
                    ${score}
                    /
                    ${selectedQuestions.length}

                </p>

                <a
                    href="../dashboard.html"
                    class="btn btn-primary">

                    Back to Dashboard

                </a>

            </div>

        </div>

    `;

}

function updateBadge(){

    let badges = [];

    if(
       localStorage.getItem(
       "quiz1_passed")
    ){

        badges.push(
            "☁ Cloud Observer"
        );

    }

    if(
       localStorage.getItem(
       "quiz2_passed")
    ){

        badges.push(
            "🌧 Warm Rain Specialist"
        );

    }

    if(
       localStorage.getItem(
       "quiz3_passed")
    ){

        badges.push(
            "❄ Cold Cloud Specialist"
        );

    }

    localStorage.setItem(
        "badges",
        JSON.stringify(
            badges
        )
    );

}