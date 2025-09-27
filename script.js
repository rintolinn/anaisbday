const gameArea = document.getElementById("gameArea");
const scoreEl = document.getElementById("score");
const timeEl = document.getElementById("time");
const messageEl = document.getElementById("message");

let score = 0;
let timeLeft = 30;
let gameInterval;
let starInterval;

function spawnStar() {
  const star = document.createElement("div");
  star.classList.add("star");

  // Random position inside gameArea
  const maxX = gameArea.clientWidth - 40;
  const maxY = gameArea.clientHeight - 40;
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;

  star.style.left = `${x}px`;
  star.style.top = `${y}px`;

  // Click handler
  star.addEventListener("click", () => {
    score++;
    scoreEl.textContent = score;
    star.remove();
  });

  // Remove after 1.5s if not clicked
  setTimeout(() => {
    if (gameArea.contains(star)) star.remove();
  }, 1500);

  gameArea.appendChild(star);
}

function startGame() {
  gameInterval = setInterval(() => {
    timeLeft--;
    timeEl.textContent = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);

  starInterval = setInterval(spawnStar, 800);
}

function endGame() {
  clearInterval(gameInterval);
  clearInterval(starInterval);
  document.querySelectorAll(".star").forEach(star => star.remove());
  messageEl.style.display = "block";
  messageEl.textContent = `🎉 Time's up! HAPPY BIRTHDAY ANAIS!`;
}

// Start game immediately
startGame();
