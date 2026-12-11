const board = document.getElementById("game-board");
const startBtn = document.getElementById("start");
const movesEl = document.getElementById("moves");
const timerEl = document.getElementById("timer");
const messageEl = document.getElementById("message");
const themeSelect = document.getElementById("theme");
const sizeSelect = document.getElementById("board-size");
const toggleModeBtn = document.getElementById("toggle-mode");

const sets = {
  food: ["🍕","🍔","🍟","🌭","🥪","🌮","🌯","🍜","🍣","🍩","🍪","🎂","🍰","🧁","🍫","🍿"],
  fruit: ["🍎","🍊","🍉","🍇","🍓","🍒","🥭","🍍","🥝","🍑","🍐","🥥","🥑"],
  vegetable: ["🥦","🥬","🍆","🥔","🥕","🌽","🍅","🧄","🧅","🥒","🌶️","🥗"],
  toolkit: ["🔧","🔨","⚙️","🪛","🪚","🔩","🪓","🧰","🪙","🪝","🪜","🪠"]
};

let moves = 0;
let timer;
let timeElapsed = 0;
let flippedCards = [];
let matchedPairs = 0;

function startGame() {
  board.innerHTML = "";
  messageEl.textContent = "";
  moves = 0;
  timeElapsed = 0;
  matchedPairs = 0;
  movesEl.textContent = "Moves: 0";
  timerEl.textContent = "Time: 0s";
  clearInterval(timer);

  // grid size
  const [cols, rows] = sizeSelect.value.split("x").map(Number);
  board.style.gridTemplateColumns = `repeat(${cols}, 1fr)`;

  const totalCards = cols * rows;
  const totalPairs = totalCards / 2;

  // pick emojis from chosen set
  const chosenSet = sets[themeSelect.value];
  let cards = chosenSet.sort(() => Math.random() - 0.5).slice(0, totalPairs);
  cards = [...cards, ...cards].sort(() => Math.random() - 0.5);

  cards.forEach(emoji => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="front">?</div>
      <div class="back">${emoji}</div>
    `;
    card.addEventListener("click", () => flipCard(card));
    board.appendChild(card);
  });

  timer = setInterval(() => {
    timeElapsed++;
    timerEl.textContent = `Time: ${timeElapsed}s`;
  }, 1000);
}

function flipCard(card) {
  if (flippedCards.length < 2 && !card.classList.contains("flip")) {
    card.classList.add("flip");
    flippedCards.push(card);

    if (flippedCards.length === 2) {
      moves++;
      movesEl.textContent = `Moves: ${moves}`;
      checkMatch();
    }
  }
}

function checkMatch() {
  const [card1, card2] = flippedCards;
  const emoji1 = card1.querySelector(".back").textContent;
  const emoji2 = card2.querySelector(".back").textContent;

  if (emoji1 === emoji2) {
    matchedPairs++;
    flippedCards = [];
    if (matchedPairs * 2 === board.children.length) {
      clearInterval(timer);
      messageEl.textContent = `You won in ${moves} moves and ${timeElapsed}s! 🎉`;
    }
  } else {
    setTimeout(() => {
      card1.classList.remove("flip");
      card2.classList.remove("flip");
      flippedCards = [];
    }, 800);
  }
}

startBtn.addEventListener("click", startGame);
toggleModeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
});
