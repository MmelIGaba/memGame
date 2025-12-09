const jsdom = require("jsdom");
const { JSDOM } = jsdom;

describe("Memory Game", () => {
  let dom, document, gameBoard, resetButton, cards, shuffle, flippedCards;

  beforeEach(async () => {
    dom = await JSDOM.fromFile("index.html", {
      runScripts: "dangerously",
      resources: "usable",
    });
    document = dom.window.document;
    gameBoard = document.getElementById("game-board");
    resetButton = document.getElementById("reset-button");

    await new Promise((resolve) => {
      dom.window.addEventListener("DOMContentLoaded", resolve);
    });

    cards = Array.from(gameBoard.querySelectorAll(".card"));
    shuffle = dom.window.shuffle;
    flippedCards = dom.window.flippedCards;

    jasmine.clock().install();
  });

  afterEach(() => {
    jasmine.clock().uninstall();

    dom.window.close();
    dom = null;
    document = null;
    gameBoard = null;
    resetButton = null;
    cards = null;
  });

  describe("Initial State", () => {
    it("should hide the reset button when no cards are flipped", () => {
      expect(resetButton.textContent).toBe("Reset Game");
      expect(resetButton.style.display).toBe("none");
    });

    it("should initialize the game board with 8 cards", () => {
      expect(cards.length).toBe(8);
    });

    it("should start with all cards un-flipped", () => {
      cards.forEach((card) => {
        expect(card.classList.contains("flipped")).toBe(false);
        expect(card.textContent).toBe("B");
      });
    });
  });

  describe("Card Flipping", () => {
    it("should flip the card when clicked", () => {
      const card = cards[0];
      card.click();
      expect(card.classList.contains("flipped")).toBeTrue();
      expect(card.textContent).toBe(card.dataset.symbol);
    });

    it("should not allow clicking on the same card twice", () => {
      const firstCard = cards[0];
      firstCard.click();

      const symbolAfterFirstClick = firstCard.textContent;

      firstCard.click();

      expect(firstCard.textContent).toBe(symbolAfterFirstClick);
      expect(document.querySelectorAll(".flipped").length).toBe(1);
    });
  });

  describe("Game Logic", () => {
    it("should shuffle the array correctly", () => {
      const array = ["A", "A", "B", "B", "C", "C", "D", "D"];
      const originalArray = [...array];

      const shuffledArray = shuffle(array);

      expect(shuffledArray).not.toEqual(originalArray);
      expect(shuffledArray.sort()).toEqual(originalArray.sort());
    });

    it("should match two cards with the same symbol", () => {
      const card1 = cards[0];
      const card2 = cards[1];

      card1.click();
      card2.click();

      jasmine.clock().tick(100); 

      expect(card1.classList.contains("flipped")).toBeTrue();
      expect(card2.classList.contains("flipped")).toBeTrue();
      expect(card1.classList.contains("matched")).toBeTrue();
      expect(card2.classList.contains("matched")).toBeTrue();
    });

    it("should not match two cards with different symbols", () => {
      const card1 = cards[0];
      const card2 = cards[2];

      card1.click();
      card2.click();

      jasmine.clock().tick(100); 

      expect(card1.classList.contains("flipped")).toBeFalse();
      expect(card2.classList.contains("flipped")).toBeFalse();
      expect(card1.classList.contains("flipped")).toBeTrue();
      expect(card2.classList.contains("flipped")).toBeTrue();
    });
  });

  it("should reset the board when the reset button is clicked", () => {
    const card = cards[0];
    card.click(); 
  
    resetButton.click();
  
    cards.forEach((card) => {
      expect(card.textContent).toBe(""); 
    });
  });
  
});
