const spellings = [
    { num: 1, word: "One", hindi: "एक", speakHindi: "Ek" },
    { num: 2, word: "Two", hindi: "दो", speakHindi: "Do" },
    { num: 3, word: "Three", hindi: "तीन", speakHindi: "Teen" },
    { num: 4, word: "Four", hindi: "चार", speakHindi: "Chaar" },
    { num: 5, word: "Five", hindi: "पाँच", speakHindi: "Paanch" },
    { num: 6, word: "Six", hindi: "छह", speakHindi: "Chhah" },
    { num: 7, word: "Seven", hindi: "सात", speakHindi: "Saat" },
    { num: 8, word: "Eight", hindi: "आठ", speakHindi: "Aath" },
    { num: 9, word: "Nine", hindi: "नौ", speakHindi: "Nau" },
    { num: 10, word: "Ten", hindi: "दस", speakHindi: "Das" },
    { num: 11, word: "Eleven", hindi: "ग्यारह", speakHindi: "Gyaarah" },
    { num: 12, word: "Twelve", hindi: "बारह", speakHindi: "Baarah" },
    { num: 13, word: "Thirteen", hindi: "तेरह", speakHindi: "Terah" },
    { num: 14, word: "Fourteen", hindi: "चौदह", speakHindi: "Chaudah" },
    { num: 15, word: "Fifteen", hindi: "पंद्रह", speakHindi: "Pandrah" },
    { num: 16, word: "Sixteen", hindi: "सोलह", speakHindi: "Solah" },
    { num: 17, word: "Seventeen", hindi: "सत्रह", speakHindi: "Satrah" },
    { num: 18, word: "Eighteen", hindi: "अठारह", speakHindi: "Athaarah" },
    { num: 19, word: "Nineteen", hindi: "उन्नीस", speakHindi: "Unnees" },
    { num: 20, word: "Twenty", hindi: "बीस", speakHindi: "Bees" },
    { num: 21, word: "Twenty One", hindi: "इक्कीस", speakHindi: "Ikkees" },
    { num: 22, word: "Twenty Two", hindi: "बाईस", speakHindi: "Baaees" },
    { num: 23, word: "Twenty Three", hindi: "तेईस", speakHindi: "Teis" },
    { num: 24, word: "Twenty Four", hindi: "चौबीस", speakHindi: "Chaubees" },
    { num: 25, word: "Twenty Five", hindi: "पच्चीस", speakHindi: "Pachchees" },
    { num: 26, word: "Twenty Six", hindi: "छब्बीस", speakHindi: "Chhabbees" },
    { num: 27, word: "Twenty Seven", hindi: "सत्ताईस", speakHindi: "Sattaaees" },
    { num: 28, word: "Twenty Eight", hindi: "अट्ठाईस", speakHindi: "Atthaaees" },
    { num: 29, word: "Twenty Nine", hindi: "उनतीस", speakHindi: "Untees" },
    { num: 30, word: "Thirty", hindi: "तीस", speakHindi: "Tees" },
    { num: 31, word: "Thirty One", hindi: "इकतीस", speakHindi: "Iktees" },
    { num: 32, word: "Thirty Two", hindi: "बत्तीस", speakHindi: "Battees" },
    { num: 33, word: "Thirty Three", hindi: "तैंतीस", speakHindi: "Taintees" },
    { num: 34, word: "Thirty Four", hindi: "चौंतीस", speakHindi: "Chauntees" },
    { num: 35, word: "Thirty Five", hindi: "पैंतीस", speakHindi: "Paintees" },
    { num: 36, word: "Thirty Six", hindi: "छत्तीस", speakHindi: "Chhattees" },
    { num: 37, word: "Thirty Seven", hindi: "सैंतीस", speakHindi: "Saintees" },
    { num: 38, word: "Thirty Eight", hindi: "अड़तीस", speakHindi: "Adtees" },
    { num: 39, word: "Thirty Nine", hindi: "उनतालीस", speakHindi: "Untaalees" },
    { num: 40, word: "Forty", hindi: "चालीस", speakHindi: "Chaalees" },
    { num: 41, word: "Forty One", hindi: "इकतालीस", speakHindi: "Iktaalees" },
    { num: 42, word: "Forty Two", hindi: "बयालीस", speakHindi: "Bayaalees" },
    { num: 43, word: "Forty Three", hindi: "तैंतालीस", speakHindi: "Taintaalees" },
    { num: 44, word: "Forty Four", hindi: "चौवालीस", speakHindi: "Chauvaalees" },
    { num: 45, word: "Forty Five", hindi: "पैंतालीस", speakHindi: "Paintaalees" },
    { num: 46, word: "Forty Six", hindi: "छियालीस", speakHindi: "Chhiyaalees" },
    { num: 47, word: "Forty Seven", hindi: "सैंतालीस", speakHindi: "Saintaalees" },
    { num: 48, word: "Forty Eight", hindi: "अड़तालीस", speakHindi: "Adtaalees" },
    { num: 49, word: "Forty Nine", hindi: "उनचास", speakHindi: "Unchaas" },
    { num: 50, word: "Fifty", hindi: "पचास", speakHindi: "Pachaas" },
    { num: 51, word: "Fifty One", hindi: "इक्यावन", speakHindi: "Ikyaavan" },
    { num: 52, word: "Fifty Two", hindi: "बावन", speakHindi: "Baavan" },
    { num: 53, word: "Fifty Three", hindi: "तिरपन", speakHindi: "Tirpan" },
    { num: 54, word: "Fifty Four", hindi: "चौवन", speakHindi: "Chauvan" },
    { num: 55, word: "Fifty Five", hindi: "पचपन", speakHindi: "Pachpan" },
    { num: 56, word: "Fifty Six", hindi: "छप्पन", speakHindi: "Chhappan" },
    { num: 57, word: "Fifty Seven", hindi: "सत्तावन", speakHindi: "Sattaavan" },
    { num: 58, word: "Fifty Eight", hindi: "अट्ठावन", speakHindi: "Atthaavan" },
    { num: 59, word: "Fifty Nine", hindi: "उनसठ", speakHindi: "Unsath" },
    { num: 60, word: "Sixty", hindi: "साठ", speakHindi: "Saath" },
    { num: 61, word: "Sixty One", hindi: "इकसठ", speakHindi: "Iksath" },
    { num: 62, word: "Sixty Two", hindi: "बासठ", speakHindi: "Baasath" },
    { num: 63, word: "Sixty Three", hindi: "तिरसठ", speakHindi: "Tirsath" },
    { num: 64, word: "Sixty Four", hindi: "चौंसठ", speakHindi: "Chaunsath" },
    { num: 65, word: "Sixty Five", hindi: "पैंसठ", speakHindi: "Painsath" },
    { num: 66, word: "Sixty Six", hindi: "छियासठ", speakHindi: "Chhiyaasath" },
    { num: 67, word: "Sixty Seven", hindi: "सड़सठ", speakHindi: "Sadsath" },
    { num: 68, word: "Sixty Eight", hindi: "अड़सठ", speakHindi: "Adsath" },
    { num: 69, word: "Sixty Nine", hindi: "उनहत्तर", speakHindi: "Unhattar" },
    { num: 70, word: "Seventy", hindi: "सत्तर", speakHindi: "Sattar" },
    { num: 71, word: "Seventy One", hindi: "इकहत्तर", speakHindi: "Ikhattar" },
    { num: 72, word: "Seventy Two", hindi: "बहत्तर", speakHindi: "Bahattar" },
    { num: 73, word: "Seventy Three", hindi: "तिहत्तर", speakHindi: "Tihattar" },
    { num: 74, word: "Seventy Four", hindi: "चौहत्तर", speakHindi: "Chauhattar" },
    { num: 75, word: "Seventy Five", hindi: "पचहत्तर", speakHindi: "Pachhattar" },
    { num: 76, word: "Seventy Six", hindi: "छिहत्तर", speakHindi: "Chhihattar" },
    { num: 77, word: "Seventy Seven", hindi: "सतहत्तर", speakHindi: "Sathattar" },
    { num: 78, word: "Seventy Eight", hindi: "अठहत्तर", speakHindi: "Athhattar" },
    { num: 79, word: "Seventy Nine", hindi: "उनासी", speakHindi: "Unaasi" },
    { num: 80, word: "Eighty", hindi: "अस्सी", speakHindi: "Assi" },
    { num: 81, word: "Eighty One", hindi: "इक्यासी", speakHindi: "Ikyaasi" },
    { num: 82, word: "Eighty Two", hindi: "बयासी", speakHindi: "Bayaasi" },
    { num: 83, word: "Eighty Three", hindi: "तिरासी", speakHindi: "Tiraasi" },
    { num: 84, word: "Eighty Four", hindi: "चौरासी", speakHindi: "Chauraasi" },
    { num: 85, word: "Eighty Five", hindi: "पचासी", speakHindi: "Pachaasi" },
    { num: 86, word: "Eighty Six", hindi: "छियासी", speakHindi: "Chhiyaasi" },
    { num: 87, word: "Eighty Seven", hindi: "सत्तासी", speakHindi: "Sattaasi" },
    { num: 88, word: "Eighty Eight", hindi: "अट्ठासी", speakHindi: "Atthaasi" },
    { num: 89, word: "Eighty Nine", hindi: "नवासी", speakHindi: "Navaasi" },
    { num: 90, word: "Ninety", hindi: "नब्बे", speakHindi: "Nabbe" },
    { num: 91, word: "Ninety One", hindi: "इक्यानबे", speakHindi: "Ikyaanbe" },
    { num: 92, word: "Ninety Two", hindi: "बानबे", speakHindi: "Baanbe" },
    { num: 93, word: "Ninety Three", hindi: "तिरानबे", speakHindi: "Tiraanbe" },
    { num: 94, word: "Ninety Four", hindi: "चौरानबे", speakHindi: "Chauraanbe" },
    { num: 95, word: "Ninety Five", hindi: "पचानबे", speakHindi: "Pachaanbe" },
    { num: 96, word: "Ninety Six", hindi: "छियानबे", speakHindi: "Chhiyaanbe" },
    { num: 97, word: "Ninety Seven", hindi: "सत्तानबे", speakHindi: "Sattaanbe" },
    { num: 98, word: "Ninety Eight", hindi: "अट्ठानबे", speakHindi: "Atthaanbe" },
    { num: 99, word: "Ninety Nine", hindi: "निन्यानबे", speakHindi: "Ninyaanbe" },
    { num: 100, word: "One Hundred", hindi: "सौ", speakHindi: "Sau" }
];

const colors = ["c-yellow", "c-blue", "c-green", "c-peach", "c-purple", "c-pink"];
const spellGrid = document.getElementById("spell-grid");

// Word ko ek-ek letter mein tod kar bolne ke liye
function getLetters(word) {
    return word.replace(/\s+/g, "").toUpperCase().split("").join(", ");
}

function speakSpelling(item) {
    window.speechSynthesis.cancel();
    const letters = getLetters(item.word);
    const fullText = `${letters}, ${item.word}. ${item.word} means ${item.speakHindi}`;

    const speech = new SpeechSynthesisUtterance(fullText);
    speech.lang = "en-IN";
    speech.rate = 0.65;
    window.speechSynthesis.speak(speech);
}

// 100 Cards automatically banana
spellings.forEach((item, index) => {
    const card = document.createElement("div");
    const colorClass = colors[index % colors.length];

    card.className = `spell-card ${colorClass}`;
    card.innerHTML = `
        <div class="spell-num">${item.num}</div>
        <div class="spell-word">${item.word}</div>
        <div class="spell-hindi">${item.hindi}</div>
    `;

    card.addEventListener("click", () => {
        speakSpelling(item);
    });

    spellGrid.appendChild(card);
});