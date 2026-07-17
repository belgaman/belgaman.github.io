document.addEventListener(
    "DOMContentLoaded",
    initializeDashboard
);

function initializeDashboard(){

    updateScores();

    updateXP();

    updateModules();

}

function updateScores(){

    const score1 =
        localStorage.getItem(
            "quiz1_score"
        ) || "-";

    const score2 =
        localStorage.getItem(
            "quiz2_score"
        ) || "-";

    const score3 =
        localStorage.getItem(
            "quiz3_score"
        ) || "-";

    const s1 =
        document.getElementById(
            "score1"
        );

    const s2 =
        document.getElementById(
            "score2"
        );

    const s3 =
        document.getElementById(
            "score3"
        );

    if(s1) s1.innerText = score1;

    if(s2) s2.innerText = score2;

    if(s3) s3.innerText = score3;

}

function updateXP(){

    const xp =
        localStorage.getItem(
            "xp"
        ) || 0;

    const xpField =
        document.getElementById(
            "xpValue"
        );

    if(xpField){

        xpField.innerText = xp;

    }

}

function updateModules(){

    updateModule2();

    updateModule3();

    updateFinal();

}

function updateModule2(){

    const container =
        document.getElementById(
            "module2Button"
        );

    if(!container) return;

    const unlocked =
        localStorage.getItem(
            "module2_unlocked"
        );

    if(unlocked){

        container.innerHTML = `

        <a
        href="modules/bab2.html"
        class="btn btn-primary">

        Open Module

        </a>

        `;

    }
    else{

        container.innerHTML = `

        <button
        class="btn btn-secondary"
        disabled>

        Locked

        </button>

        `;

    }

}

function updateModule3(){

    const container =
        document.getElementById(
            "module3Button"
        );

    if(!container) return;

    const unlocked =
        localStorage.getItem(
            "module3_unlocked"
        );

    if(unlocked){

        container.innerHTML = `

        <a
        href="modules/bab3.html"
        class="btn btn-primary">

        Open Module

        </a>

        `;

    }
    else{

        container.innerHTML = `

        <button
        class="btn btn-secondary"
        disabled>

        Locked

        </button>

        `;

    }

}

function updateFinal(){

    const container =
        document.getElementById(
            "finalButton"
        );

    if(!container) return;

    const unlocked =
        localStorage.getItem(
            "final_unlocked"
        );

    if(unlocked){

        container.innerHTML = `

        <a
        href="quiz/final.html"
        class="btn btn-warning">

        Start Final Assessment

        </a>

        `;

    }
    else{

        container.innerHTML = `

        <button
        class="btn btn-secondary"
        disabled>

        Locked

        </button>

        `;

    }

}