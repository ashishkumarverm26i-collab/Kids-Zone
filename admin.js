function getAdminPin() {
    return localStorage.getItem("kidsAdminPin") || "1234";
} 
let currentFilter = "all";
let searchQuery = "";

const loginOverlay = document.getElementById("login-overlay");
const dashboardWrapper = document.getElementById("dashboard-wrapper");
const pinInput = document.getElementById("admin-pin");
const loginBtn = document.getElementById("login-btn");
const loginError = document.getElementById("login-error");
const logoutBtn = document.getElementById("logout-btn");

const statStars = document.getElementById("stat-stars");
const statVideos = document.getElementById("stat-videos");
const statPoems = document.getElementById("stat-poems");
const miniTotalContent = document.getElementById("mini-total-content");

const tableBody = document.getElementById("content-table-body");
const addForm = document.getElementById("add-content-form");
const typeSelect = document.getElementById("item-type");
const titleInput = document.getElementById("item-title");
const urlGroup = document.getElementById("url-group");
const textGroup = document.getElementById("text-group");
const urlInput = document.getElementById("item-url");
const textInput = document.getElementById("item-text");
const searchInput = document.getElementById("admin-search");

// 1. LOGIN / LOCK LOGIC
function unlockDashboard() {
    if (pinInput.value === getAdminPin()) {
        loginOverlay.classList.add("hidden");
        dashboardWrapper.classList.remove("hidden");
        updateStatsAndTable();
        initCharts();
    } else {
        loginError.textContent = "❌ Wrong PIN!";
    }
}
loginBtn.addEventListener("click", unlockDashboard);
pinInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") unlockDashboard();
});

logoutBtn.addEventListener("click", () => {
    pinInput.value = "";
    loginError.textContent = "";
    dashboardWrapper.classList.add("hidden");
    loginOverlay.classList.remove("hidden");
});

// 2. VIDEO vs POEM FORM TOGGLE
typeSelect.addEventListener("change", () => {
    if (typeSelect.value === "video") {
        urlGroup.classList.remove("hidden");
        textGroup.classList.add("hidden");
    } else {
        urlGroup.classList.add("hidden");
        textGroup.classList.remove("hidden");
    }
});

// YouTube link ko embed format mein convert karna
function convertToEmbed(url) {
    let videoId = "";
    if (url.includes("youtu.be/")) {
        videoId = url.split("youtu.be/")[1].split("?")[0];
    } else if (url.includes("watch?v=")) {
        videoId = url.split("watch?v=")[1].split("&")[0];
    } else if (url.includes("/embed/")) {
        return url;
    }
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
}

// 3. ADD CONTENT TO LOCALSTORAGE
addForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const saved = JSON.parse(localStorage.getItem("kidsPoemsData")) || [];
    const type = typeSelect.value;

    const newItem = {
        id: Date.now(),
        type: type,
        title: titleInput.value.trim(),
        videoUrl: type === "video" ? convertToEmbed(urlInput.value.trim()) : "",
        content: type === "poem" ? textInput.value.trim() : ""
    };

    saved.unshift(newItem);
    localStorage.setItem("kidsPoemsData", JSON.stringify(saved));

    addForm.reset();
    typeSelect.dispatchEvent(new Event("change"));
    updateStatsAndTable();
    alert("✅ The content is now live on Kids Zone.");
});

// 4. UPDATE STATS & TABLE
function updateStatsAndTable() {
    const saved = JSON.parse(localStorage.getItem("kidsPoemsData")) || [];
    const stars = Number(localStorage.getItem("kidsStars")) || 0;

    const videoCount = saved.filter((x) => x.type === "video").length;
    const poemCount = saved.filter((x) => x.type === "poem").length + 3; // 3 built-in poems

    statStars.textContent = stars;
    statVideos.textContent = videoCount;
    statPoems.textContent = poemCount;
    miniTotalContent.textContent = videoCount + poemCount;

    // Filter + Search
    const filtered = saved.filter((item) => {
        const matchType = currentFilter === "all" || item.type === currentFilter;
        const matchSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase());
        return matchType && matchSearch;
    });

    tableBody.innerHTML = "";
    if (filtered.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="4" style="text-align:center; color:#94a3b8; padding:24px;">Koi custom video ya poem nahi mila. Right side se add karo!</td></tr>`;
        return;
    }

    filtered.forEach((item) => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${item.title}</td>
            <td><span class="type-badge ${item.type === "video" ? "type-video" : "type-poem"}">${item.type.toUpperCase()}</span></td>
            <td><span class="status-live">● Live</span></td>
            <td><button class="btn-del" data-id="${item.id}">Delete</button></td>
        `;
        tr.querySelector(".btn-del").addEventListener("click", () => {
            const updated = saved.filter((x) => x.id !== item.id);
            localStorage.setItem("kidsPoemsData", JSON.stringify(updated));
            updateStatsAndTable();
        });
        tableBody.appendChild(tr);
    });
}

// Filter Pills & Live Search
document.querySelectorAll(".f-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
        document.querySelectorAll(".f-pill").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentFilter = btn.dataset.type;
        updateStatsAndTable();
    });
});

searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    updateStatsAndTable();
});

// Quick Add Button scroll
document.getElementById("quick-add-btn").addEventListener("click", () => {
    titleInput.focus();
});

// 5. CHARTS (MUSE DASHBOARD STYLE)
let chartsInitialized = false;
function initCharts() {
    if (chartsInitialized) return;
    chartsInitialized = true;

    // Left White Bar Chart on Blue Gradient
    new Chart(document.getElementById("barChart"), {
        type: "bar",
        data: {
            labels: ["A-Z", "1-100", "Spell", "Math", "Table", "Poem"],
            datasets: [{
                data: [85, 70, 60, 95, 75, 90],
                backgroundColor: "#ffffff",
                borderRadius: 6,
                barThickness: 12
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { color: "#e0e7ff" }, grid: { display: false } },
                y: { ticks: { color: "#e0e7ff" }, grid: { color: "rgba(255,255,255,0.15)" } }
            }
        }
    });

    // Right Smooth Line Chart
    new Chart(document.getElementById("lineChart"), {
        type: "line",
        data: {
            labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
            datasets: [
                {
                    label: "Stars Won",
                    data: [5, 12, 18, 14, 28, 22, Number(localStorage.getItem("kidsStars")) || 30],
                    borderColor: "#1890ff",
                    tension: 0.4,
                    borderWidth: 3,
                    pointRadius: 3
                },
                {
                    label: "Poems & Videos",
                    data: [3, 6, 10, 12, 15, 18, 24],
                    borderColor: "#a855f7",
                    tension: 0.4,
                    borderWidth: 3,
                    pointRadius: 3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: { legend: { position: "top", align: "end" } },
            scales: {
                x: { grid: { display: false } },
                y: { grid: { color: "#f1f5f9" } }
            }
        }
    });
}
// 6. CHANGE ADMIN PIN LOGIC
const changePinForm = document.getElementById("change-pin-form");
const oldPinInput = document.getElementById("old-pin");
const newPinInput = document.getElementById("new-pin");
const pinMsg = document.getElementById("pin-msg");

changePinForm.addEventListener("submit", (e) => {
    e.preventDefault();

    if (oldPinInput.value !== getAdminPin()) {
        pinMsg.style.color = "#dc2626";
        pinMsg.textContent = "❌ Purana PIN galat hai!";
        return;
    }

    const updatedPin = newPinInput.value.trim();
    if (updatedPin.length < 4) {
        pinMsg.style.color = "#dc2626";
        pinMsg.textContent = "❌ Naya PIN kam se kam 4 digits ka hona chahiye.";
        return;
    }

    localStorage.setItem("kidsAdminPin", updatedPin);
    changePinForm.reset();
    pinMsg.style.color = "#10b981";
    pinMsg.textContent = "✅ PIN successfully change ho gaya!";
});
// ===============================
// 7. PROFILE MODAL OPEN / CLOSE
// ===============================
const profileBtn = document.getElementById("profile-btn");
const profileModal = document.getElementById("profile-modal");
const closeModalBtn = document.getElementById("close-modal-btn");

profileBtn.addEventListener("click", () => {
    pinMsg.textContent = "";
    profileModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
    profileModal.classList.add("hidden");
});

profileModal.addEventListener("click", (e) => {
    if (e.target === profileModal) profileModal.classList.add("hidden");
});

// ===============================
// 8. SIDEBAR NAVIGATION (DASHBOARD vs POEMS & VIDEOS DETAILS)
// ===============================
const statsSection = document.querySelector(".stats-grid");
const chartsSection = document.getElementById("charts-section");
const bottomSection = document.querySelector(".bottom-grid");
const manageDetailsSection = document.getElementById("manage-details-section");
const detailedGrid = document.getElementById("detailed-cards-grid");
const navButtons = document.querySelectorAll(".side-nav button.nav-item");
const pageTitleMain = document.getElementById("page-title-main");
const pageTitleCrumb = document.getElementById("page-title-crumb");

function renderDetailedView() {
    const saved = JSON.parse(localStorage.getItem("kidsPoemsData")) || [];
    detailedGrid.innerHTML = "";

    if (saved.length === 0) {
        detailedGrid.innerHTML = `<p style="color:#64748b;">Abhi koi custom video ya poem add nahi hai. Dashboard se add karo!</p>`;
        return;
    }

    saved.forEach((item) => {
        const card = document.createElement("div");
        card.className = "detail-item-card";
        const addedDate = new Date(item.id).toLocaleDateString("en-IN");

        if (item.type === "video") {
            card.innerHTML = `
                <div class="card-head" style="margin-bottom:6px;">
                    <h4>🎬 ${item.title}</h4>
                    <span class="type-badge type-video">VIDEO</span>
                </div>
                <iframe src="${item.videoUrl}" allowfullscreen></iframe>
                <p class="detail-meta"><strong>Link:</strong> ${item.videoUrl}<br><strong>Added:</strong> ${addedDate}</p>
                <button class="btn-del" data-id="${item.id}">Delete Video 🗑</button>
            `;
        } else {
            card.innerHTML = `
                <div class="card-head" style="margin-bottom:6px;">
                    <h4>📖 ${item.title}</h4>
                    <span class="type-badge type-poem">POEM</span>
                </div>
                <div class="detail-lyrics">${item.content.replace(/\n/g, "<br>")}</div>
                <p class="detail-meta"><strong>Added:</strong> ${addedDate}</p>
                <button class="btn-del" data-id="${item.id}">Delete Poem 🗑</button>
            `;
        }

        card.querySelector(".btn-del").addEventListener("click", () => {
            const updated = saved.filter((x) => x.id !== item.id);
            localStorage.setItem("kidsPoemsData", JSON.stringify(updated));
            updateStatsAndTable();
            renderDetailedView();
        });

        detailedGrid.appendChild(card);
    });
}

function switchTab(section) {
    navButtons.forEach((b) => b.classList.toggle("active", b.dataset.section === section));

    if (section === "manage") {
        statsSection.classList.add("hidden");
        chartsSection.classList.add("hidden");
        bottomSection.classList.add("hidden");
        manageDetailsSection.classList.remove("hidden");
        pageTitleMain.textContent = "Poems & Videos Details";
        pageTitleCrumb.textContent = "Poems & Videos";
        renderDetailedView();
    } else {
        statsSection.classList.remove("hidden");
        chartsSection.classList.remove("hidden");
        bottomSection.classList.remove("hidden");
        manageDetailsSection.classList.add("hidden");
        pageTitleMain.textContent = "Dashboard";
        pageTitleCrumb.textContent = "Dashboard";
        updateStatsAndTable();
    }
}

navButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.section));
});

document.getElementById("back-to-dash-btn").addEventListener("click", () => switchTab("overview"));