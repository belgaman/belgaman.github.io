let moduleId = 1;

let questions = [];
let selectedQuestions = [];

let currentQuestion = 0;
let score = 0;
let userAnswers = [];

document.addEventListener(
    "DOMContentLoaded",
    initializeQuiz
);

async function initializeQuiz(){

    const params =
        new URLSearchParams(
            window.location.search
        );

    moduleId =
        parseInt(
            params.get("module")
        );

    if(!moduleId){

        moduleId = 1;

    }

    document.getElementById(
        "quizTitle"
    ).innerText =
        `Module ${moduleId} Quiz`;

    let numberOfQuestions = 7;

    if(moduleId === 2){

        numberOfQuestions = 10;

    }

    await startQuiz(
        moduleId,
        numberOfQuestions
    );

}

async function startQuiz(
    moduleId,
    numberOfQuestions
){

    const response =
        await fetch(
            "../data/soal_kuis_awan.json"
        );

    let data =
        await response.json();

    data =
        assignModule(data);

    questions =
        data.filter(
            q =>
            q.module === moduleId
        );

    questions =
        shuffleArray(questions);

    selectedQuestions =
        questions.slice(
            0,
            numberOfQuestions
        );

    selectedQuestions =
    selectedQuestions.map(
        shuffleOptions
    );
    

    renderQuestion();

}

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

function shuffleArray(array){

    let arr =
        [...array];

    for(
        let i=arr.length-1;
        i>0;
        i--
    ){

        const j =
            Math.floor(
                Math.random()*(i+1)
            );

        [arr[i],arr[j]]=
        [arr[j],arr[i]];

    }

    return arr;

}

function renderQuestion(){

    updateProgress();

    const q =
        selectedQuestions[
            currentQuestion
        ];

    let html = `

    <div class="card">

    <div class="card-body">

    <h5>

    Question
    ${currentQuestion+1}
    /
    ${selectedQuestions.length}

    </h5>

    <p class="lead mt-4">

    ${q.question}

    </p>

    `;

    q.options.forEach(
        (option,index)=>{

        html += `

        <div class="form-check mt-3">

        <input
        class="form-check-input"
        type="radio"
        name="answer"
        value="${index}">

        <label
        class="form-check-label">

        ${option}

        </label>

        </div>

        `;

    });

    html += `

    <button
    class="btn btn-primary mt-4"
    onclick="submitAnswer()">

    Submit Answer

    </button>

    </div>

    </div>

    `;

    document.getElementById(
        "quizContainer"
    ).innerHTML = html;

    document.getElementById(
        "questionIndicator"
    ).innerHTML =

    `Question
    ${currentQuestion+1}
    of
    ${selectedQuestions.length}`;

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
        userAnswers[currentQuestion] = answer;

    const q =
        selectedQuestions[
            currentQuestion
        ];

    if(answer === q.correct){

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
    document.getElementById(
        "liveScore"
    ).innerText = score;
}

function showFeedback(
    isCorrect,
    q
){

    let html="";

    if(isCorrect){

        html = `

        <div
        class="alert alert-success">

        <h4>

        ✅ Correct

        </h4>

        <p>

        ${q.explanation}

        </p>

        </div>

        `;

    }
    else{

        html = `

        <div
        class="alert alert-danger">

        <h4>

        ❌ Incorrect

        </h4>

        <p>

        Correct Answer:

        <strong>

        ${q.options[q.correct]}

        </strong>

        </p>

        <hr>

        <p>

        ${q.explanation}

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

    bar.style.width =
    percent + "%";

    bar.innerText =
    percent + "%";

}

function addXP(points){

    let xp =
    parseInt(
    localStorage.getItem("xp")
    ) || 0;

    xp += points;

    localStorage.setItem(
    "xp",
    xp
    );

}

function finishQuiz(){

    const finalScore =
        Math.round(
    (
    score
    /
    selectedQuestions.length
    ) * 100
    );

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

    unlockNextModule();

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

    <hr>

    <p>

    Correct Answers:
    ${score}
    /
    ${selectedQuestions.length}

    </p>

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

    </div>

    </div>

    `;

    if(finalScore >= 70){

    addXP(50);

}

}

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

function shuffleOptions(question){

    const options =
        question.options.map(
            (text,index)=>({
                text,
                original:index
            })
        );

    for(let i=options.length-1;i>0;i--){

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

function previousQuestion(){

    if(currentQuestion > 0){

        currentQuestion--;

        renderQuestion();

    }

}

localStorage.setItem(

    `quiz${moduleId}_completed_at`,

    new Date().toISOString()

);
