const colors = ["c-yellow", "c-blue", "c-green", "c-peach", "c-purple", "c-pink"];
const numGrid = document.getElementById("num-grid");

// Slow aur clear voice
function speakNumber(num) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(String(num));
    speech.lang = "en-IN";
    speech.rate = 0.7;
    window.speechSynthesis.speak(speech);
}

// 1 se 100 tak cards automatically banana
for (let i = 1; i <= 100; i++) {
    const card = document.createElement("div");
    const colorClass = colors[(i - 1) % colors.length];

    card.className = `num-card ${colorClass}`;
    card.textContent = i;

    card.addEventListener("click", () => {
        speakNumber(i);
    });

    numGrid.appendChild(card);
}