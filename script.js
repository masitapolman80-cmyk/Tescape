/* =====================================================
   TRANSFORMATION ESCAPE
   Main JavaScript
===================================================== */


/* ================= GAME STATE ================= */

let score = 0;
let lives = 3;
let keys = 0;
let currentRoom = 1;
let currentQuestion = null;
let selectedAnswer = null;
let timer = 60;
let timerInterval = null;


/* ================= ROOM DATA ================= */

const rooms = {

    1: {
        name: "TRANSLASI",
        icon: "↔️",

        questions: [

            {
                text:
                    "Titik A(2, 3) ditranslasikan 4 satuan ke kanan dan 2 satuan ke atas. Tentukan koordinat A'!",

                formula:
                    "(x, y) → (x + a, y + b)",

                options: [
                    "(6, 5)",
                    "(−2, 5)",
                    "(6, 1)",
                    "(2, 7)"
                ],

                answer: "(6, 5)",

                points: 100,

                original: [2, 3],
                result: [6, 5]
            },

            {
                text:
                    "Titik B(−3, 4) ditranslasikan 5 satuan ke kanan dan 3 satuan ke bawah. Tentukan B'!",

                formula:
                    "(x, y) → (x + a, y + b)",

                options: [
                    "(2, 1)",
                    "(−8, 7)",
                    "(2, 7)",
                    "(−8, 1)"
                ],

                answer: "(2, 1)",

                points: 100,

                original: [-3, 4],
                result: [2, 1]
            },

            {
                text:
                    "Titik C(4, −2) ditranslasikan 3 satuan ke kiri dan 5 satuan ke atas. Tentukan C'!",

                formula:
                    "(x, y) → (x + a, y + b)",

                options: [
                    "(7, 3)",
                    "(1, 3)",
                    "(1, −7)",
                    "(7, −7)"
                ],

                answer: "(1, 3)",

                points: 100,

                original: [4, -2],
                result: [1, 3]
            }

        ]
    },


    2: {
        name: "REFLEKSI",
        icon: "🪞",

        questions: [

            {
                text:
                    "Titik A(3, 5) direfleksikan terhadap sumbu-X. Tentukan koordinat A'!",

                formula:
                    "Refleksi sumbu-X: (x, y) → (x, −y)",

                options: [
                    "(−3, 5)",
                    "(3, −5)",
                    "(−3, −5)",
                    "(5, 3)"
                ],

                answer: "(3, −5)",

                points: 150,

                original: [3, 5],
                result: [3, -5]
            },

            {
                text:
                    "Titik B(−4, 2) direfleksikan terhadap sumbu-Y. Tentukan B'!",

                formula:
                    "Refleksi sumbu-Y: (x, y) → (−x, y)",

                options: [
                    "(4, 2)",
                    "(−4, −2)",
                    "(4, −2)",
                    "(−2, 4)"
                ],

                answer: "(4, 2)",

                points: 150,

                original: [-4, 2],
                result: [4, 2]
            },

            {
                text:
                    "Titik C(−2, −5) direfleksikan terhadap sumbu-X. Tentukan C'!",

                formula:
                    "Refleksi sumbu-X: (x, y) → (x, −y)",

                options: [
                    "(2, −5)",
                    "(−2, 5)",
                    "(2, 5)",
                    "(−5, −2)"
                ],

                answer: "(−2, 5)",

                points: 150,

                original: [-2, -5],
                result: [-2, 5]
            }

        ]
    },


    3: {
        name: "ROTASI",
        icon: "🔄",

        questions: [

            {
                text:
                    "Titik A(2, 1) dirotasikan 90° berlawanan arah jarum jam terhadap titik pusat O(0,0). Tentukan A'!",

                formula:
                    "Rotasi 90°: (x, y) → (−y, x)",

                options: [
                    "(−1, 2)",
                    "(1, −2)",
                    "(2, −1)",
                    "(−2, 1)"
                ],

                answer: "(−1, 2)",

                points: 200,

                original: [2, 1],
                result: [-1, 2]
            },

            {
                text:
                    "Titik B(3, −2) dirotasikan 90° berlawanan arah jarum jam terhadap O(0,0). Tentukan B'!",

                formula:
                    "Rotasi 90°: (x, y) → (−y, x)",

                options: [
                    "(−2, −3)",
                    "(2, 3)",
                    "(3, 2)",
                    "(−3, −2)"
                ],

                answer: "(2, 3)",

                points: 200,

                original: [3, -2],
                result: [2, 3]
            },

            {
                text:
                    "Titik C(4, 2) dirotasikan 180° terhadap O(0,0). Tentukan C'!",

                formula:
                    "Rotasi 180°: (x, y) → (−x, −y)",

                options: [
                    "(−4, −2)",
                    "(4, −2)",
                    "(−4, 2)",
                    "(2, 4)"
                ],

                answer: "(−4, −2)",

                points: 200,

                original: [4, 2],
                result: [-4, -2]
            }

        ]
    },


    4: {
        name: "DILATASI",
        icon: "🔍",

        questions: [

            {
                text:
                    "Titik A(2, 3) didilatasi dengan pusat O(0,0) dan faktor skala 2. Tentukan A'!",

                formula:
                    "Dilatasi: (x, y) → (kx, ky)",

                options: [
                    "(4, 6)",
                    "(1, 1.5)",
                    "(2, 6)",
                    "(6, 4)"
                ],

                answer: "(4, 6)",

                points: 250,

                original: [2, 3],
                result: [4, 6]
            },

            {
                text:
                    "Titik B(6, 4) didilatasi dengan pusat O(0,0) dan faktor skala 1/2. Tentukan B'!",

                formula:
                    "Dilatasi: (x, y) → (kx, ky)",

                options: [
                    "(12, 8)",
                    "(3, 2)",
                    "(6, 2)",
                    "(2, 3)"
                ],

                answer: "(3, 2)",

                points: 250,

                original: [6, 4],
                result: [3, 2]
            },

            {
                text:
                    "Titik C(−3, 2) didilatasi dengan faktor skala 3 terhadap O(0,0). Tentukan C'!",

                formula:
                    "Dilatasi: (x, y) → (kx, ky)",

                options: [
                    "(−9, 6)",
                    "(9, −6)",
                    "(−1, 6)",
                    "(−9, 2)"
                ],

                answer: "(−9, 6)",

                points: 250,

                original: [-3, 2],
                result: [-9, 6]
            }

        ]
    }

};


/* ================= PAGE CONTROL ================= */

function showPage(id) {

    document.querySelectorAll(".page")
        .forEach(page => {
            page.classList.remove("active");
        });

    document.getElementById(id)
        .classList.add("active");
}


/* ================= START ================= */

function startGame() {

    score = 0;
    lives = 3;
    keys = 0;

    updateStats();

    showPage("map");

    updateMap();
}


/* ================= OPEN ROOM ================= */

function openRoom(roomNumber) {

    if (roomNumber > keys + 1) {

        alert(
            "🔒 Ruangan ini masih terkunci!\n\n" +
            "Selesaikan ruangan sebelumnya terlebih dahulu."
        );

        return;
    }

    currentRoom = roomNumber;

    loadQuestion();

    showPage("game");
}


/* ================= LOAD QUESTION ================= */

function loadQuestion() {

    clearInterval(timerInterval);

    timer = 60;

    document.getElementById("timer")
        .textContent = timer;

    const room = rooms[currentRoom];

    const questions = room.questions;

    currentQuestion =
        questions[
        Math.floor(Math.random() * questions.length)
        ];

    selectedAnswer = null;

    document.getElementById("roomTitle")
        .textContent =
        `ROOM ${currentRoom} ${room.icon}`;

    document.getElementById("roomLabel")
        .textContent =
        `ROOM ${currentRoom} • ${room.name}`;

    document.getElementById("question")
        .textContent =
        currentQuestion.text;

    document.getElementById("formulaBox")
        .textContent =
        currentQuestion.formula;

    document.getElementById("feedback")
        .textContent = "";

    document.getElementById("feedback")
        .className = "feedback";

    createAnswers();

    drawCoordinatePlane(
        currentQuestion.original,
        currentQuestion.result
    );

    startTimer();
}


/* ================= ANSWERS ================= */

function createAnswers() {

    const area =
        document.getElementById("answerArea");

    area.innerHTML = "";

    const grid =
        document.createElement("div");

    grid.className = "answer-grid";

    currentQuestion.options
        .forEach(option => {

            const button =
                document.createElement("button");

            button.type = "button";

            button.className =
                "answer-option";

            button.textContent = option;

            button.addEventListener(
                "click",
                () => selectAnswer(button, option)
            );

            grid.appendChild(button);

        });

    area.appendChild(grid);
}


/* ================= SELECT ANSWER ================= */

function selectAnswer(button, answer) {

    document.querySelectorAll(
        ".answer-option"
    ).forEach(btn => {

        btn.classList.remove("selected");

    });

    button.classList.add("selected");

    selectedAnswer = answer;
}


/* ================= CHECK ================= */

function checkAnswer() {

    if (!selectedAnswer) {

        showFeedback(
            "⚠️ Pilih salah satu jawaban terlebih dahulu.",
            "wrong"
        );

        return;
    }

    if (
        selectedAnswer ===
        currentQuestion.answer
    ) {

        clearInterval(timerInterval);

        score += currentQuestion.points;

        showFeedback(
            `🎉 BENAR! +${currentQuestion.points} points!`,
            "correct"
        );

        updateStats();

        setTimeout(() => {

            completeRoom();

        }, 1300);

    } else {

        lives--;

        updateStats();

        showFeedback(
            "❌ Jawaban belum tepat. Coba lagi!",
            "wrong"
        );

        const panel =
            document.querySelector(".lesson-panel");

        panel.classList.add("shake");

        setTimeout(() => {

            panel.classList.remove("shake");

        }, 400);

        if (lives <= 0) {

            setTimeout(() => {

                alert(
                    "💔 Game Over!\n\n" +
                    "Nyawamu habis. Coba lagi!"
                );

                restartGame();

            }, 800);
        }
    }
}


/* ================= COMPLETE ROOM ================= */

function completeRoom() {

    if (keys < currentRoom) {

        keys++;

    }

    updateStats();

    updateMap();

    if (keys >= 4) {

        setTimeout(() => {

            showWin();

        }, 500);

    } else {

        setTimeout(() => {

            showPage("map");

        }, 500);

    }
}


/* ================= TIMER ================= */

function startTimer() {

    timerInterval =
        setInterval(() => {

            timer--;

            document.getElementById("timer")
                .textContent = timer;

            if (timer <= 0) {

                clearInterval(timerInterval);

                lives--;

                updateStats();

                showFeedback(
                    "⏰ Waktu habis! Nyawamu berkurang.",
                    "wrong"
                );

                setTimeout(() => {

                    if (lives <= 0) {

                        restartGame();

                    } else {

                        loadQuestion();

                    }

                }, 1200);
            }

        }, 1000);
}


/* ================= FEEDBACK ================= */

function showFeedback(message, type) {

    const feedback =
        document.getElementById("feedback");

    feedback.textContent = message;

    feedback.className =
        `feedback ${type}`;
}


/* ================= STATS ================= */

function updateStats() {

    document.getElementById("score")
        .textContent = score;

    document.getElementById("lives")
        .textContent = lives;

    document.getElementById("keys")
        .textContent = keys;

    document.getElementById("gameScore")
        .textContent = score;

    document.getElementById("gameLives")
        .textContent = lives;

}


/* ================= MAP ================= */

function updateMap() {

    for (let i = 1; i <= 4; i++) {

        const room =
            document.getElementById(
                `room${i}`
            );

        if (i <= keys + 1) {

            room.classList.remove("locked");

            room.classList.add("unlocked");

            room.querySelector("span")
                .textContent =
                i <= keys ? "✅" : "🔓";

        } else {

            room.classList.remove("unlocked");

            room.classList.add("locked");

            room.querySelector("span")
                .textContent = "🔒";
        }
    }

    const progress =
        (keys / 4) * 100;

    document.getElementById("progressBar")
        .style.width = `${progress}%`;

    document.getElementById("progressText")
        .textContent =
        `${keys} / 4 Rooms`;
}


/* ================= BACK MAP ================= */

function backToMap() {

    clearInterval(timerInterval);

    updateMap();

    showPage("map");
}


/* ================= WIN ================= */

function showWin() {

    clearInterval(timerInterval);

    document.getElementById("finalScore")
        .textContent = score;

    document.getElementById("finalKeys")
        .textContent = `${keys}/4`;

    let message = "";

    if (score >= 800) {

        message =
            "🌟 MASTER OF TRANSFORMATIONS!";

    } else if (score >= 500) {

        message =
            "🎉 GREAT JOB!";

    } else {

        message =
            "👏 GOOD WORK! Keep practicing!";

    }

    document.getElementById("finalMessage")
        .textContent = message;

    showPage("win");
}


/* ================= RESTART ================= */

function restartGame() {

    clearInterval(timerInterval);

    score = 0;
    lives = 3;
    keys = 0;

    updateStats();

    updateMap();

    showPage("map");
}


/* =====================================================
   COORDINATE PLANE
===================================================== */

function drawCoordinatePlane(original, result) {

    const canvas =
        document.getElementById("canvas");

    const ctx =
        canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(
        0,
        0,
        width,
        height
    );


    /* BACKGROUND */

    ctx.fillStyle = "#f8fafc";

    ctx.fillRect(
        0,
        0,
        width,
        height
    );


    const centerX = width / 2;
    const centerY = height / 2;

    const scale = 32;


    /* GRID */

    ctx.strokeStyle = "#dbeafe";
    ctx.lineWidth = 1;

    for (
        let x = centerX;
        x <= width;
        x += scale
    ) {

        ctx.beginPath();

        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);

        ctx.stroke();
    }

    for (
        let x = centerX;
        x >= 0;
        x -= scale
    ) {

        ctx.beginPath();

        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);

        ctx.stroke();
    }

    for (
        let y = centerY;
        y <= height;
        y += scale
    ) {

        ctx.beginPath();

        ctx.moveTo(0, y);
        ctx.lineTo(width, y);

        ctx.stroke();
    }

    for (
        let y = centerY;
        y >= 0;
        y -= scale
    ) {

        ctx.beginPath();

        ctx.moveTo(0, y);
        ctx.lineTo(width, y);

        ctx.stroke();
    }


    /* AXIS */

    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 2;

    ctx.beginPath();

    ctx.moveTo(0, centerY);
    ctx.lineTo(width, centerY);

    ctx.stroke();

    ctx.beginPath();

    ctx.moveTo(centerX, 0);
    ctx.lineTo(centerX, height);

    ctx.stroke();


    /* LABEL */

    ctx.fillStyle = "#334155";

    ctx.font = "bold 14px Arial";

    ctx.fillText(
        "X",
        width - 20,
        centerY - 10
    );

    ctx.fillText(
        "Y",
        centerX + 10,
        20
    );


    /* NUMBER */

    ctx.font = "11px Arial";

    for (
        let i = -7;
        i <= 7;
        i++
    ) {

        if (i !== 0) {

            let x =
                centerX + i * scale;

            ctx.fillText(
                i,
                x - 4,
                centerY + 16
            );

            let y =
                centerY - i * scale;

            ctx.fillText(
                i,
                centerX + 7,
                y + 4
            );
        }
    }


    /* ORIGINAL POINT */

    drawPoint(
        ctx,
        original[0],
        original[1],
        centerX,
        centerY,
        scale,
        "#64748b",
        "A"
    );


    /* RESULT */

    drawPoint(
        ctx,
        result[0],
        result[1],
        centerX,
        centerY,
        scale,
        "#06b6d4",
        "A'"
    );


    /* CONNECTOR */

    ctx.strokeStyle =
        "rgba(124,58,237,.5)";

    ctx.lineWidth = 2;

    ctx.setLineDash([6, 6]);

    ctx.beginPath();

    ctx.moveTo(
        centerX + original[0] * scale,
        centerY - original[1] * scale
    );

    ctx.lineTo(
        centerX + result[0] * scale,
        centerY - result[1] * scale
    );

    ctx.stroke();

    ctx.setLineDash([]);
}


/* ================= POINT ================= */

function drawPoint(
    ctx,
    x,
    y,
    centerX,
    centerY,
    scale,
    color,
    label
) {

    const px =
        centerX + x * scale;

    const py =
        centerY - y * scale;


    ctx.beginPath();

    ctx.arc(
        px,
        py,
        8,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = color;

    ctx.fill();


    ctx.fillStyle = "#111827";

    ctx.font = "bold 14px Arial";

    ctx.fillText(
        `${label} (${x}, ${y})`,
        px + 10,
        py - 10
    );
}


/* ================= INITIALIZE ================= */

updateStats();
updateMap();
showPage("home");