const startDate = new Date("2026-10-21T00:00:00");

function updateCounter() {
  const now = new Date();
  const diff = now - startDate;

  if (diff < 0) return;

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  document.getElementById("days").textContent = days;
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCounter, 1000);
updateCounter();

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.15 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

const loveBtn = document.getElementById("loveBtn");
const secretMsg = document.getElementById("secretMsg");
const heartsContainer = document.getElementById("hearts-container");

loveBtn.addEventListener("click", () => {
  secretMsg.classList.remove("hidden");

  const symbols = ["❤️", "💖", "💗", "💕", "✨"];
  for (let i = 0; i < 25; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.animationDuration = 2 + Math.random() * 2 + "s";
      heart.style.fontSize = 1 + Math.random() * 1.4 + "rem";
      heartsContainer.appendChild(heart);

      setTimeout(() => heart.remove(), 4000);
    }, i * 80);
  }
});