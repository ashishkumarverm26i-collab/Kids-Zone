const alphabets = [
    { letter: "A", word: "Apple", emoji: "🍎" },
    { letter: "B", word: "Ball", emoji: "⚽" },
    { letter: "C", word: "Cat", emoji: "🐱" },
    { letter: "D", word: "Dog", emoji: "🐶" },
    { letter: "E", word: "Elephant", emoji: "🐘" },
    { letter: "F", word: "Fish", emoji: "🐟" },
    { letter: "G", word: "Grapes", emoji: "🍇" },
    { letter: "H", word: "House", emoji: "🏠" },
    { letter: "I", word: "Ice Cream", emoji: "🍦" },
    { letter: "J", word: "Jug", emoji: "🏺" },
    { letter: "K", word: "Kite", emoji: "🪁" },
    { letter: "L", word: "Lion", emoji: "🦁" },
    { letter: "M", word: "Mango", emoji: "🥭" },
    { letter: "N", word: "Nest", emoji: "🪺" },
    { letter: "O", word: "Orange", emoji: "🍊" },
    { letter: "P", word: "Parrot", emoji: "🦜" },
    { letter: "Q", word: "Queen", emoji: "👑" },
    { letter: "R", word: "Rabbit", emoji: "🐰" },
    { letter: "S", word: "Sun", emoji: "☀️" },
    { letter: "T", word: "Tiger", emoji: "🐯" },
    { letter: "U", word: "Umbrella", emoji: "☂️" },
    { letter: "V", word: "Van", emoji: "🚐" },
    { letter: "W", word: "Watch", emoji: "⌚" },
    { letter: "X", word: "Xylophone", emoji: "🎼" },
    { letter: "Y", word: "Yak", emoji: "🐃" },
    { letter: "Z", word: "Zebra", emoji: "🦓" }
];

const colors = ["c-yellow", "c-blue", "c-green", "c-peach", "c-purple", "c-pink"];
const azGrid = document.getElementById("az-grid");

function speakText(text) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.65;
    window.speechSynthesis.speak(speech);
}

if (azGrid) {
    alphabets.forEach((item, index) => {
        const card = document.createElement("div");
        const colorClass = colors[index % colors.length];

        card.className = `az-card ${colorClass}`;
        card.innerHTML = `
            <div class="az-letter">${item.letter}</div>
            <span class="az-emoji">${item.emoji}</span>
            <div class="az-word">${item.word}</div>
        `;

        card.addEventListener("click", () => {
            speakText(`${item.letter} for ${item.word}`);
        });

        azGrid.appendChild(card);
    });
}