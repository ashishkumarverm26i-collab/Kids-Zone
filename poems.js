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
    },
    {
        id: 1,
        type: "poem",
        title: "सुबह सवेरे उठते हैं (Subah Savere Uthte Hain)",
        content: "सुबह सवेरे उठते हैं,\nसब बड़ों को प्रणाम करते हैं।\nरोज़ मंजन हम करते हैं,\nमल-मल कर नहाते हैं।\nसाफ-सुथरे कपड़े पहनकर,\nपढ़ने स्कूल जाते हैं।"
    },
    {
        id: 2,
        type: "poem",
        title: "अच्छी आदतें (Acchi Aadatein)",
        content: "रोज़ सवेरे जल्दी उठना,\nदाँत साफ तुम करना।\nसाबुन से तुम हाथ धोकर,\nअच्छा खाना खाना।\nसमय पर पढ़ना, समय पर खेलना,\nयही हैं अच्छी आदतें।\nजो इन बातों को मानता,\nसबका प्यारा बनता।"
    },
    {
        id: 3,
        type: "poem",
        title: "नन्ही चींटी (Nanhi Cheenti)",
        content: "नन्ही चींटी चलती जाती,\nदाना मुँह में भरती जाती।\nदीवारों पर चढ़ती जाती,\nफिसल-फिसल कर गिरती जाती।\nफिर भी हिम्मत कभी न हारती,\nअपनी मंज़िल पा ही जाती।"
    },
    {
        id: 4,
        type: "poem",
        title: "बिल्ली मौसी की सीख (Billi Mausi Ki Seekh)",
        content: "बिल्ली मौसी बड़ी सयानी,\nरोज़ पीती साफ पानी।\nताज़ा खाना हरदम खाती,\nबासी चीज़ न मुँह लगाती।\nसाफ-सफाई उसे है भाती,\nअच्छी सेहत का राज़ बताती।"
    },
    {
        id: 5,
        type: "poem",
        title: "हाथ धोना (Haath Dhona)",
        content: "खाना खाने से पहले,\nऔर खाना खाने के बाद।\nसाबुन से तुम हाथ धोना,\nरखना हमेशा यह बात याद।\nकीटाणु सब भाग जाएंगे,\nहम स्वस्थ और खुश रह पाएंगे।"
    },
    {
        id: 6,
        type: "poem",
        title: "सड़क के नियम (Sadak Ke Niyam)",
        content: "लाल बत्ती कहती थम,\nचलते-चलते रुकते हम।\nपीली बत्ती कहे होशियार,\nचलने को अब हो तैयार।\nहरी बत्ती कहती चल,\nआगे बढ़ता जा हर पल।"
    },
    {
        id: 7,
        type: "poem",
        title: "सच बोलो (Sach Bolo)",
        content: "सदा सभी से सच तुम बोलो,\nमीठी वाणी कान में घोलो।\nझूठ कभी भी मत अपनाना,\nसबके दिल में जगह बनाना।\nसच्चा बच्चा सबको भाता,\nहर कोई उसे गले लगाता।"
    },
    {
        id: 8,
        type: "poem",
        title: "मिल-जुलकर रहना (Mil-Julkar Rehna)",
        content: "आपस में मत झगड़ा करना,\nमिल-जुलकर तुम रहना सीखो।\nअपने खिलौने और मिठाई,\nसबके संग तुम बाँटना सीखो।\nप्यार से जब हम रहते हैं,\nअच्छे बच्चे कहलाते हैं।"
    },
    {
        id: 9,
        type: "poem",
        title: "पेड़ लगाओ (Ped Lagao)",
        content: "आओ मिलकर पेड़ लगाएं,\nधरती को खुशहाल बनाएं।\nपेड़ हमें हैं फल-फूल देते,\nबदले में कुछ भी न लेते।\nठंडी-ठंडी हवा चलाते,\nहमारा जीवन स्वस्थ बनाते।"
    },
    {
        id: 10,
        type: "poem",
        title: "पानी बचाओ (Paani Bachao)",
        content: "नल को खुला कभी न छोड़ो,\nबूँद-बूँद तुम पानी जोड़ो।\nजल ही सबका जीवन है,\nयह धरती का अनमोल धन है।\nपानी व्यर्थ नहीं बहाना,\nसब को यह बात समझाना।"
    },
    {
        id: 1,
        type: "poem",
        title: "सुबह सवेरे उठते हैं (Subah Savere Uthte Hain)",
        content: "सुबह सवेरे उठते हैं,\nसब बड़ों को प्रणाम करते हैं।\nरोज़ मंजन हम करते हैं,\nमल-मल कर नहाते हैं।\nसाफ-सुथरे कपड़े पहनकर,\nपढ़ने स्कूल जाते हैं।"
    },
    {
        id: 2,
        type: "poem",
        title: "अच्छी आदतें (Acchi Aadatein)",
        content: "रोज़ सवेरे जल्दी उठना,\nदाँत साफ तुम करना।\nसाबुन से तुम हाथ धोकर,\nअच्छा खाना खाना।\nसमय पर पढ़ना, समय पर खेलना,\nयही हैं अच्छी आदतें।\nजो इन बातों को मानता,\nसबका प्यारा बनता।"
    },
    {
        id: 3,
        type: "poem",
        title: "नन्ही चींटी (Nanhi Cheenti)",
        content: "नन्ही चींटी चलती जाती,\nदाना मुँह में भरती जाती।\nदीवारों पर चढ़ती जाती,\nफिसल-फिसल कर गिरती जाती।\nफिर भी हिम्मत कभी न हारती,\nअपनी मंज़िल पा ही जाती।"
    },
    {
        id: 4,
        type: "poem",
        title: "बिल्ली मौसी की सीख (Billi Mausi Ki Seekh)",
        content: "बिल्ली मौसी बड़ी सयानी,\nरोज़ पीती साफ पानी।\nताज़ा खाना हरदम खाती,\nबासी चीज़ न मुँह लगाती।\nसाफ-सफाई उसे है भाती,\nअच्छी सेहत का राज़ बताती।"
    },
    {
        id: 5,
        type: "poem",
        title: "हाथ धोना (Haath Dhona)",
        content: "खाना खाने से पहले,\nऔर खाना खाने के बाद।\nसाबुन से तुम हाथ धोना,\nरखना हमेशा यह बात याद।\nकीटाणु सब भाग जाएंगे,\nहम स्वस्थ और खुश रह पाएंगे।"
    },
    {
        id: 6,
        type: "poem",
        title: "सड़क के नियम (Sadak Ke Niyam)",
        content: "लाल बत्ती कहती थम,\nचलते-चलते रुकते हम।\nपीली बत्ती कहे होशियार,\nचलने को अब हो तैयार।\nहरी बत्ती कहती चल,\nआगे बढ़ता जा हर पल।"
    },
    {
        id: 7,
        type: "poem",
        title: "सच बोलो (Sach Bolo)",
        content: "सदा सभी से सच तुम बोलो,\nमीठी वाणी कान में घोलो।\nझूठ कभी भी मत अपनाना,\nसबके दिल में जगह बनाना।\nसच्चा बच्चा सबको भाता,\nहर कोई उसे गले लगाता।"
    },
    {
        id: 8,
        type: "poem",
        title: "मिल-जुलकर रहना (Mil-Julkar Rehna)",
        content: "आपस में मत झगड़ा करना,\nमिल-जुलकर तुम रहना सीखो।\nअपने खिलौने और मिठाई,\nसबके संग तुम बाँटना सीखो।\nप्यार से जब हम रहते हैं,\nअच्छे बच्चे कहलाते हैं।"
    },
    {
        id: 9,
        type: "poem",
        title: "पेड़ लगाओ (Ped Lagao)",
        content: "आओ मिलकर पेड़ लगाएं,\nधरती को खुशहाल बनाएं।\nपेड़ हमें हैं फल-फूल देते,\nबदले में कुछ भी न लेते।\nठंडी-ठंडी हवा चलाते,\nहमारा जीवन स्वस्थ बनाते।"
    },
    {
        id: 10,
        type: "poem",
        title: "पानी बचाओ (Paani Bachao)",
        content: "नल को खुला कभी न छोड़ो,\nबूँद-बूँद तुम पानी जोड़ो।\nजल ही सबका जीवन है,\nयह धरती का अनमोल धन है।\nपानी व्यर्थ नहीं बहाना,\nसब को यह बात समझाना।"
    },
    {
        id: 11,
        type: "poem",
        title: "बंदर मामा पहन पजामा (Bandar Mama Pahan Pajama)",
        content: "बंदर मामा पहन पजामा,\nदावत खाने आए।\nढीला कुर्ता, टोपी, जूता,\nपहन बहुत इतराए।\nरसगुल्ले पर जी ललचाया,\nमुँह में रखा गप से।\nनरम-नरम था, गरम-नरम था,\nजीभ जल गई लप से।\nबंदर मामा रोते-रोते,\nवापस घर को आए।\nफेंकी टोपी, फेंका जूता,\nरोए और पछताए।"
    },
    {
        id: 12,
        type: "poem",
        title: "आलू कचालू बेटा (Aloo Kachaloo Beta)",
        content: "आलू कचालू बेटा कहाँ गए थे,\nबैंगन की टोकरी में सो रहे थे।\nबैंगन ने लात मारी रो रहे थे,\nमम्मी ने प्यार किया हँस रहे थे।\nपापा ने पैसे दिए नाच रहे थे,\nभैया ने लड्डू दिए खा रहे थे।"
    },
    {
        id: 13,
        type: "poem",
        title: "मोटू राम (Motu Ram)",
        content: "मोटू राम ने खाए लड्डू,\nपेट हो गया गोल-मटोल।\nचलने लगे तो लुढ़क गए,\nजैसे हो कोई बड़ा सा ढोल।\nअम्मा बोलीं उठो-उठो,\nमोटू बोले हाय रे पेट,\nअब न खाऊँगा ज्यादा लड्डू,\nवरना हो जाऊँगा लेट।"
    },
    {
        id: 14,
        type: "poem",
        title: "बिल्ली मौसी (Billi Mausi)",
        content: "बिल्ली मौसी, बिल्ली मौसी,\nकहाँ से आई हो?\nकितने चूहे मारे तुमने,\nकितने खा के आई हो?\nक्या बताऊँ लोमड़ी बहन,\nआज नहीं कुछ बात बनी।\nमैंने भी तो खाया खाना,\nपर वो था सिर्फ़ पानी!"
    },
    {
        id: 15,
        type: "poem",
        title: "हाथी राजा कहाँ चले (Hathi Raja Kahan Chale)",
        content: "हाथी राजा कहाँ चले,\nसूँड़ हिलाकर कहाँ चले?\nमेरे घर भी आओ न,\nहलवा पूरी खाओ न।\nआओ बैठो कुर्सी पर,\nकुर्सी बोली चटर-पटर!\nचटर-पटर, चटर-पटर!"
    },
    {
        id: 16,
        type: "poem",
        title: "लाला जी ने केला खाया (Lala Ji Ne Kela Khaya)",
        content: "लाला जी ने केला खाया,\nकेला खा के मुँह पिचकाया।\nमुँह पिचका के तोंद फुलाई,\nतोंद फुला के कदम बढ़ाया।\nकदम के नीचे छिलका आया,\nलाला जी गिरे धड़ाम,\nमुँह से निकला हाय राम!"
    },
    {
        id: 17,
        type: "poem",
        title: "चुन्नू मुन्नू थे दो भाई (Chunnu Munnu The Do Bhai)",
        content: "चुन्नू मुन्नू थे दो भाई,\nरसगुल्ले पर हुई लड़ाई।\nचुन्नू बोला मैं खाऊँगा,\nमुन्नू बोला मैं खाऊँगा।\nहल्ला सुनकर मम्मी आईं,\nदोनों को एक चपत लगाई।\nआधा तू ले चुन्नू बेटा,\nआधा तू ले मुन्नू बेटा।\nअब न करना कभी लड़ाई,\nमिलकर रहना दोनों भाई।"
    },
    {
        id: 18,
        type: "poem",
        title: "मेंढक मामा (Mendhak Mama)",
        content: "मेंढक मामा टर्र-टर्र करते,\nबारिश में हैं खूब उछलते।\nपहन के चश्मा, टाई लगाकर,\nचले घूमने छाता तानकर।\nफिसला पैर तो गिरे धड़ाम,\nचश्मा टूटा, निकला काम!"
    },
    {
        id: 19,
        type: "poem",
        title: "भालू वाला आया (Bhalu Wala Aaya)",
        content: "भालू वाला आया, भालू वाला आया,\nसाथ में अपने भालू लाया।\nडम-डम डमरू बजा रहा है,\nभालू नाच दिखा रहा है।\nठुमक-ठुमक कर नाचे भालू,\nदेख के बच्चे बोले—वाह भालू!"
    },
    {
        id: 20,
        type: "poem",
        title: "तितली उड़ी (Titli Udi)",
        content: "तितली उड़ी, बस में चढ़ी,\nसीट ना मिली तो रोने लगी।\nड्राइवर ने बोला, आजा मेरे पास,\nतितली बोली, मेरा घर है पास।\nमेरा घर है पास, मेरा घर है पास।"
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
