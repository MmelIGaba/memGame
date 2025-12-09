document.addEventListener("DOMContentLoaded", () => {
  const gameBoard = document.getElementById("game-board");
  const resetButton = document.getElementById("reset-button");
  const pointsDisplay = document.getElementById("points");
  const stepsDisplay = document.getElementById("steps");

  const cards = [];

  const symbols = [
    "images/joystick.png",
    "images/joystick.png",
    "images/dice.png",
    "images/dice.png",
    "images/mushroom.png",
    "images/mushroom.png",
    "images/fire.png",
    "images/fire.png"
  ];

  window.flippedCards = [];
  let matches = 0;
  let points = 0;
  let steps = 0;

  function initGame() {
    resetButton.style.display = "none";
    shuffle(symbols);

    for (let i = 0; i < symbols.length; i++) {
      const card = document.createElement("div");
      card.classList.add("card");
      card.dataset.symbol = symbols[i];
      card.addEventListener("click", flipCard);
      gameBoard.appendChild(card);
      cards.push(card);
    }
  }

  window.shuffle = function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  };

  function flipCard() {
    if (this.classList.contains("flipped") || flippedCards.length === 2) return;

    if (flippedCards.length === 0) {
      resetButton.style.display = "block";
    }

    this.classList.add("flipped");
    this.innerHTML = `<img src="${this.dataset.symbol}" alt="icon" class="card-icon" />`;
    flippedCards.push(this);

    if (flippedCards.length === 2) {
      steps++;
      stepsDisplay.textContent = steps;
      setTimeout(checkMatch, 800);
    }
  }

  window.checkMatch = function checkMatch() {
    const [card1, card2] = flippedCards;

    if (card1.dataset.symbol === card2.dataset.symbol) {
      matches++;
      points += 10; // ✅ award points for a match
      pointsDisplay.textContent = points;

      if (matches === symbols.length / 2) {
        setTimeout(() => {
          document.getElementById("win-msg").textContent =
            "Congratulations, you won!";
        }, 500);
      }
    } else {
      // ❌ mismatch → subtract points
      points -= 2;
      if (points < 0) points = 0;
      pointsDisplay.textContent = points;

      card1.classList.remove("flipped");
      card1.innerHTML = "";
      card2.classList.remove("flipped");
      card2.innerHTML = "";
    }

    flippedCards = [];
  };

  function resetBoard() {
    while (gameBoard.firstChild) {
      gameBoard.removeChild(gameBoard.firstChild);
    }

    cards.length = 0;
    flippedCards = [];
    matches = 0;
    points = 0;
    steps = 0;

    pointsDisplay.textContent = points;
    stepsDisplay.textContent = steps;

    initGame();
  }

  function resetGame() {
    resetBoard();
    document.getElementById("win-msg").textContent = "";
  }

  resetButton.addEventListener("click", resetGame);

  initGame();
});
