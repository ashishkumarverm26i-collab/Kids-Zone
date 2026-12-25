const selectorEl = document.getElementById("table-selector");
const titleEl = document.getElementById("table-title");
const rowsEl = document.getElementById("table-rows");
const listenAllBtn = document.getElementById("listen-all-btn");

const speakWords = ["", "ones", "twos", "threes", "fours", "fives", "sixes", "sevens", "eights", "nines", "tens"];
let currentTable = 2;

function speak(text) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.72;
    window.speechSynthesis.speak(speech);
}
function speak(text) {
    if (isMuted) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.72;
    window.speechSynthesis.speak(speech);
}

function renderTable(num) {
    currentTable = num;
    titleEl.textContent = `Table of ${num}`;
    rowsEl.innerHTML = "";

    document.querySelectorAll(".t-num-btn").forEach((btn) => {
        btn.classList.toggle("active", Number(btn.textContent) === num);
    });

    for (let i = 1; i <= 10; i++) {
        const row = document.createElement("div");
        row.className = "table-row";
        row.textContent = `${num} × ${i} = ${num * i}`;

        row.addEventListener("click", () => {
            speak(`${num} ${speakWords[i]} are ${num * i}`);
        });

        rowsEl.appendChild(row);
    }
}

for (let n = 1; n <= 20; n++) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "t-num-btn";
    btn.textContent = n;

    btn.addEventListener("click", () => {
        window.speechSynthesis.cancel();
        renderTable(n);
    });

    selectorEl.appendChild(btn);
}
let isMuted = false;
const muteBtn = document.getElementById("mute-btn");

// Poora table ek saath sunne ke liye
listenAllBtn.addEventListener("click", () => {
    let fullText = `Table of ${currentTable}. `;
    for (let i = 1; i <= 10; i++) {
        fullText += `${currentTable} ${speakWords[i]} are ${currentTable * i}. `;
    }
    speak(fullText);
});
muteBtn.addEventListener("click", () => {
    isMuted = !isMuted;
    if (isMuted) {
        window.speechSynthesis.cancel();
        muteBtn.textContent = "🔇 Off";
    } else {
        muteBtn.textContent = "🔊 On";
    }
});

// Page khulte hi Table of 2 dikhao
renderTable(2);