const TOTAL_QUESTIONS = 10;
let currentOp = "+";
let questions = [];
let currentIndex = 0;
let isMuted = false;
let stars = Number(localStorage.getItem("kidsStars")) || 0;

const quizArea = document.getElementById("quiz-area");
const finalResult = document.getElementById("final-result");
const finalScoreText = document.getElementById("final-score-text");
const finalDetails = document.getElementById("final-details");

const qCounterEl = document.getElementById("q-counter");
const questionEl = document.getElementById("math-question");
const inputEl = document.getElementById("math-input");
const resultEl = document.getElementById("math-result");
const scoreEl = document.getElementById("math-score");
const paletteEl = document.getElementById("q-palette");

const mathForm = document.getElementById("math-form");
const skipBtn = document.getElementById("skip-btn");
const submitTestBtn = document.getElementById("submit-test-btn");
const restartBtn = document.getElementById("restart-btn");
const muteBtn = document.getElementById("mute-btn");
const opButtons = document.querySelectorAll(".op-btn");

scoreEl.textContent = `⭐ Stars: ${stars}`;

function speak(text) {
    if (isMuted) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.8;
    window.speechSynthesis.speak(speech);
}

function getRandom(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// 10 Unique Random Questions banana (koi repeat nahi hoga)
function generateQuizSet() {
    questions = [];
    const used = new Set();

    while (questions.length < TOTAL_QUESTIONS) {
        let a, b, ans, text;

        if (currentOp === "+") {
            a = getRandom(1, 15);
            b = getRandom(1, 15);
            ans = a + b;
            text = `${a} + ${b} = ?`;
        } else if (currentOp === "-") {
            a = getRandom(5, 20);
            b = getRandom(1, a);
            ans = a - b;
            text = `${a} − ${b} = ?`;
        } else if (currentOp === "*") {
            a = getRandom(1, 10);
            b = getRandom(1, 10);
            ans = a * b;
            text = `${a} × ${b} = ?`;
        } else if (currentOp === "/") {
            b = getRandom(1, 10);
            ans = getRandom(1, 10);
            a = b * ans;
            text = `${a} ÷ ${b} = ?`;
        }

        if (!used.has(text)) {
            used.add(text);
            questions.push({
                text: text,
                answer: ans,
                userAns: "",
                status: "unanswered" // unanswered, correct, wrong, skipped
            });
        }
    }

    currentIndex = 0;
    quizArea.classList.remove("hidden");
    finalResult.classList.add("hidden");
    renderQuestion();
}

// Current Question screen par dikhana
function renderQuestion() {
    const q = questions[currentIndex];
    qCounterEl.textContent = `Question ${currentIndex + 1} of ${TOTAL_QUESTIONS}`;
    questionEl.textContent = q.text;
    inputEl.value = q.userAns;

    if (q.status === "correct") {
        resultEl.textContent = "🎉 Very Good! Shabaash!";
        resultEl.style.color = "#16a34a";
    } else if (q.status === "wrong") {
        resultEl.textContent = `❌ Wrong! Sahi answer: ${q.answer}`;
        resultEl.style.color = "#dc2626";
    } else {
        resultEl.textContent = "";
    }

    renderPalette();
    inputEl.focus();
}

// Neeche 1 se 10 tak clickable numbers banana
function renderPalette() {
    paletteEl.innerHTML = "";
    questions.forEach((q, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = idx + 1;
        btn.className = "q-num-btn";

        if (idx === currentIndex) btn.classList.add("current");
        if (q.status !== "unanswered") btn.classList.add(q.status);

        btn.addEventListener("click", () => {
            currentIndex = idx;
            renderQuestion();
        });

        paletteEl.appendChild(btn);
    });
}

// Final Scorecard dikhana (Auto ya Manual Submit par)
function finishTest() {
    const correctCount = questions.filter((q) => q.status === "correct").length;
    const wrongCount = questions.filter((q) => q.status === "wrong").length;
    const skippedCount = TOTAL_QUESTIONS - correctCount - wrongCount;

    quizArea.classList.add("hidden");
    finalResult.classList.remove("hidden");

    finalScoreText.textContent = `Score: ${correctCount} / ${TOTAL_QUESTIONS}`;
    finalDetails.textContent = `✅ Right: ${correctCount}  |  ❌ Wrong: ${wrongCount}  |  ⏭ Skipped: ${skippedCount}`;
    speak(`Test complete! You scored ${correctCount} out of ${TOTAL_QUESTIONS}`);
}

// Answer Check karna
mathForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = questions[currentIndex];
    const userAns = Number(inputEl.value);
    q.userAns = inputEl.value;

    if (userAns === q.answer) {
        if (q.status !== "correct") {
            stars++;
            localStorage.setItem("kidsStars", stars);
            scoreEl.textContent = `⭐ Stars: ${stars}`;
        }
        q.status = "correct";
        resultEl.textContent = "🎉 Very Good! Shabaash!";
        resultEl.style.color = "#16a34a";
        speak("Very good! Shabaash!");
    } else {
        q.status = "wrong";
        resultEl.textContent = `❌ Wrong! Sahi answer: ${q.answer}`;
        resultEl.style.color = "#dc2626";
        speak("Try again!");
    }

    renderPalette();

    // Check karo kya saare 10 questions attempt ho gaye -> Auto Submit
    const allDone = questions.every((item) => item.status === "correct" || item.status === "wrong");
    if (allDone) {
        setTimeout(finishTest, 1000);
    } else if (currentIndex < TOTAL_QUESTIONS - 1) {
        setTimeout(() => {
            currentIndex++;
            renderQuestion();
        }, 1000);
    }
});

skipBtn.addEventListener("click", () => {
    if (questions[currentIndex].status === "unanswered") {
        questions[currentIndex].status = "skipped";
    }
    currentIndex = (currentIndex + 1) % TOTAL_QUESTIONS;
    renderQuestion();
});

// Manual Submit & Play Again
submitTestBtn.addEventListener("click", finishTest);
restartBtn.addEventListener("click", generateQuizSet);

// Operator Switch (+, -, ×, ÷)
opButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        opButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentOp = btn.dataset.op;
        generateQuizSet();
    });
});

// Mute Toggle
muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (isMuted) {
        window.speechSynthesis.cancel();
        muteBtn.textContent = "🔇OFF";
    } else {
        muteBtn.textContent = "🔊 ON";
    }
});

generateQuizSet();