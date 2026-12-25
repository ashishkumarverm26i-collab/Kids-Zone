const defaultItems = [
    {
        id: 1,
        type: "poem",
        title: "Twinkle Twinkle Little Star ⭐",
        content: "Twinkle, twinkle, little star,\nHow I wonder what you are!\nUp above the world so high,\nLike a diamond in the sky."
    },
    {
        id: 2,
        type: "poem",
        title: "Johny Johny Yes Papa 🍬",
        content: "Johny, Johny, Yes, Papa?\nEating sugar? No, Papa!\nTelling lies? No, Papa!\nOpen your mouth, Ha! Ha! Ha!"
    },
    {
        id: 3,
        type: "poem",
        title: "Machli Jal Ki Rani Hai 🐟",
        content: "Machli jal ki rani hai,\nJeevan uska paani hai.\nHaath lagao toh dar jayegi,\nBahar nikalo toh mar jayegi."
    }
];

const poemsListEl = document.getElementById("poems-list");
const tabBtns = document.querySelectorAll(".p-tab");
let currentFilter = "all";

function getAllItems() {
    const saved = JSON.parse(localStorage.getItem("kidsPoemsData")) || [];
    return [...saved, ...defaultItems]; // Admin wale naye items upar dikhenge
}

function speakPoem(text) {
    if (isMuted) return;
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.72;
    window.speechSynthesis.speak(speech);
}
function speakPoem(text) {
    window.speechSynthesis.cancel();
    const speech = new SpeechSynthesisUtterance(text);
    speech.lang = "en-IN";
    speech.rate = 0.72;
    window.speechSynthesis.speak(speech);
}
let isMuted = false;
const muteBtn = document.getElementById("mute-btn");

function renderPoems() {
    const items = getAllItems();
    poemsListEl.innerHTML = "";

    const filtered = items.filter((item) => {
        if (currentFilter === "all") return true;
        return item.type === currentFilter;
    });

    if (filtered.length === 0) {
        poemsListEl.innerHTML = `<p style="text-align:center; color:#64748b; padding:20px;">Abhi koi item nahi hai.</p>`;
        return;
    }

    filtered.forEach((item) => {
        const card = document.createElement("div");
        card.className = "poem-card";

        if (item.type === "video") {
            card.innerHTML = `
                <h3>🎬 ${item.title}</h3>
                <div class="video-wrap">
                    <iframe src="${item.videoUrl}" allowfullscreen></iframe>
                </div>
            `;
        } else {
            card.innerHTML = `
                <div class="poem-head">
                    <h3>${item.title}</h3>
                    <button class="listen-btn">🔊 Listen</button>
                </div>
                <p class="poem-text">${item.content.replace(/\n/g, "<br>")}</p>
            `;
            card.querySelector(".listen-btn").addEventListener("click", () => {
                speakPoem(item.content);
            });
        }

        poemsListEl.appendChild(card);
    });
}

// Filter Tabs (All / Poems / Videos)
tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.filter;
        window.speechSynthesis.cancel();
        renderPoems();
    });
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

renderPoems();