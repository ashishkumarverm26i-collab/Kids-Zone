const starCountEl = document.getElementById("star-count");
const savedStars = Number(localStorage.getItem("kidsStars")) || 0;

if (starCountEl) {
    starCountEl.textContent = savedStars;
}