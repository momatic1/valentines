const noBtn = document.getElementById("no");
const yesBtn = document.getElementById("yes");
const result = document.getElementById("result");
const buttons = document.querySelector(".buttons");

let lastMoveTime = 0;
const MOVE_DELAY = 300; // ms – smiruje ponašanje

buttons.addEventListener("mousemove", (e) => {
  const now = Date.now();
  if (now - lastMoveTime < MOVE_DELAY) return;

  const noRect = noBtn.getBoundingClientRect();
  const parentRect = buttons.getBoundingClientRect();

  const mouseX = e.clientX;
  const mouseY = e.clientY;

  const noCenterX = noRect.left + noRect.width / 2;
  const noCenterY = noRect.top + noRect.height / 2;

  const distance = Math.hypot(mouseX - noCenterX, mouseY - noCenterY);

  if (distance < 110) {
    lastMoveTime = now;

    const maxX = parentRect.width - noRect.width;
    const maxY = parentRect.height - noRect.height;

    const x = Math.random() * maxX;
    const y = Math.random() * maxY;

    noBtn.style.left = `${x}px`;
    noBtn.style.top = `${y}px`;
  }
});

// Klik na "Da"
yesBtn.addEventListener("click", () => {
  yesBtn.disabled = true;
  result.classList.remove("hidden");
});