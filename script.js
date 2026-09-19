document.addEventListener("DOMContentLoaded", () => {
  const TARGET_WORDS = {
    5: [
      "SOUND", "WEARY", "PILLS", "VAGUE", "APPLE", "BEACH", "BRAIN", "BREAD", "BRUSH",
      "CHAIR", "CHEST", "CLOCK", "CLOUD", "DANCE", "DREAM", "DRIVE", "EARTH",
      "FLAME", "FRUIT", "GLASS", "GREEN", "HEART", "HOUSE", "JUICE", "LIGHT",
      "MONEY", "MUSIC", "PARTY", "PLANT", "RADIO", "RIVER", "SMILE", "SPACE",
      "STONE", "TABLE", "TRAIN", "WATER", "WORLD", "YOUTH", "ZEBRA", "SMART",
      "CRANE", "SLATE", "AUDIO", "ADIEU", "RAISE", "ARISE", "TIGER", "CANDY",
      "STORM", "SHINE", "SHARK", "WHALE", "POWER", "GRAPE", "LEMON", "PEACH"
    ],
    6: [
      "ACTION", "BEAUTY", "CASTLE", "DOCTOR", "ENERGY", "FAMILY", "GARDEN",
      "HEALTH", "ISLAND", "JUNGLE", "KNIGHT", "LEMONS", "MARKET", "NATURE",
      "ORANGE", "PLANET", "RECORD", "SILVER", "SPRING", "SUMMER", "TRAVEL",
      "WINTER", "YELLOW", "ZOMBIE", "BOTTLE", "CAMERA", "DOLLAR", "FLOWER",
      "ANIMAL", "BANANA", "BRIDGE", "CANDLE", "DRAGON", "ENGINE", "FOREST", "PURPLE"
    ],
    10: [
      "BACKGROUND", "BASKETBALL", "DICTIONARY", "EVERYTHING", "FRIENDSHIP",
      "GOVERNMENT", "LEADERSHIP", "MANAGEMENT", "NEWSPAPER", "PRODUCTION",
      "REVOLUTION", "SUCCESSFUL", "TELEVISION", "UNIVERSITY", "VOLCANOES"
    ]
  };

  const VALID_DICTIONARY_5 = [
    "SOUND", "WEARY", "PILLS", "VAGUE", "APPLE", "BEACH", "BRAIN", "BREAD", "BRUSH",
    "CHAIR", "CHEST", "CLOCK", "CLOUD", "DANCE", "DREAM", "DRIVE", "EARTH", "FLAME",
    "FRUIT", "GLASS", "GREEN", "HEART", "HOUSE", "JUICE", "LIGHT", "MONEY", "MUSIC",
    "PARTY", "PLANT", "RADIO", "RIVER", "SMILE", "SPACE", "STONE", "TABLE", "TRAIN",
    "WATER", "WORLD", "YOUTH", "ZEBRA", "SMART", "MOUSE", "CRANE", "SLATE", "AUDIO",
    "ADIEU", "RAISE", "ARISE", "TIGER", "LION", "HAPPY", "SWEET", "CANDY", "STORM",
    "SHINE", "SHARK", "WHALE", "POWER", "GRAPE", "LEMON", "PLUM", "PEACH", "MANGO",
    "BERRY", "MELON", "OLIVE", "HORSE", "SNAKE", "RABBIT", "GUESS", "MATCH", "SCORE",
    "LEVEL", "SPEED", "TRAIL", "BOUND", "ROUND", "POUND", "FOUND", "GAUNT", "PLUMP",
    "BLUNT", "SHARP", "GREAT", "GRAND", "SHINE", "SKIRT", "SHIRT", "TOWEL", "PLATE",
    "GLASS", "SPOON", "FORK", "KNIFE", "SHEET", "BLANK", "STORM", "CLOUD", "OCEAN",
    "BEACH", "COAST", "SHORE", "RIVER", "POND", "LAKE", "STREAM", "VALLEY", "MOUNT",
    "PLAIN", "FIELD", "FOREST", "PLANT", "FLOWER", "TREE", "GRASS", "ROOTS", "FRUIT",
    "STEAK", "ROAST", "BAKE", "FRY", "BOIL", "COOK", "CHEF", "SERVE", "TASTE", "SMELL",
    "TOUCH", "SIGHT", "SOUND", "AUDIO", "VOICE", "SPEAK", "TALK", "SHOUT", "WHISP",
    "WRITE", "READ", "TEXT", "PAPER", "PENCIL", "PAINT", "BRUSH", "COLOR", "SHADE",
    "LIGHT", "DARK", "BLACK", "WHITE", "RED", "BLUE", "GREEN", "BROWN", "PINK", "GOLD"
  ];

  const VALID_DICTIONARY_6 = [
    "ACTION", "BEAUTY", "CASTLE", "DOCTOR", "ENERGY", "FAMILY", "GARDEN",
    "HEALTH", "ISLAND", "JUNGLE", "KNIGHT", "LEMONS", "MARKET", "NATURE",
    "ORANGE", "PLANET", "RECORD", "SILVER", "SPRING", "SUMMER", "TRAVEL",
    "WINTER", "YELLOW", "ZOMBIE", "BOTTLE", "CAMERA", "DOLLAR", "FLOWER",
    "ANIMAL", "BANANA", "BRIDGE", "CANDLE", "DRAGON", "ENGINE", "FOREST", "PURPLE"
  ];

  const VALID_DICTIONARY_10 = [
    "BACKGROUND", "BASKETBALL", "DICTIONARY", "EVERYTHING", "FRIENDSHIP",
    "GOVERNMENT", "LEADERSHIP", "MANAGEMENT", "NEWSPAPER", "PRODUCTION",
    "REVOLUTION", "SUCCESSFUL", "TELEVISION", "UNIVERSITY", "VOLCANOES"
  ];

  const dictionarySet = {
    5: new Set([...TARGET_WORDS[5], ...VALID_DICTIONARY_5]),
    6: new Set([...TARGET_WORDS[6], ...VALID_DICTIONARY_6]),
    10: new Set([...TARGET_WORDS[10], ...VALID_DICTIONARY_10])
  };

  let currentLength = 5;
  let targetWord = "";
  let currentRow = 0;
  let currentTile = 0;
  let isGameOver = false;
  let isRevealing = false;
  let guesses = [];

  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const grid = document.getElementById("grid");
  const keyboard = document.getElementById("keyboard");
  const toast = document.getElementById("toast");
  const modal = document.getElementById("modal");
  const helpBtn = document.getElementById("help-btn");
  const closeBtn = document.getElementById("close-modal");
  const restartBtn = document.getElementById("restart-btn");
  const backBtn = document.getElementById("back-btn");

  // Mode Selection Listeners
  document.querySelectorAll(".mode-btn").forEach(button => {
    button.addEventListener("click", () => {
      const length = parseInt(button.getAttribute("data-length"), 10);
      startGame(length);
    });
  });

  function startGame(length) {
    currentLength = length;
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    document.getElementById("modal-subtitle").textContent = `Guess the ${length}-letter Wordle in 6 tries.`;
    
    const maxW = length === 10 ? "max-w-[440px]" : "max-w-[350px]";
    grid.className = `grid gap-1.5 w-full ${maxW}`;

    initGame();
  }

  function showStartScreen() {
    gameScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  }

  function initGame() {
    const wordPool = TARGET_WORDS[currentLength];
    targetWord = wordPool[Math.floor(Math.random() * wordPool.length)];

    currentRow = 0;
    currentTile = 0;
    isGameOver = false;
    isRevealing = false;
    guesses = Array(6).fill("").map(() => Array(currentLength).fill(""));

    grid.innerHTML = "";
    for (let i = 0; i < 6; i++) {
      const row = document.createElement("div");
      row.className = "row flex gap-1.5 justify-center w-full";
      row.id = `row-${i}`;
      for (let j = 0; j < currentLength; j++) {
        const tile = document.createElement("div");
        tile.className = "tile";
        tile.id = `tile-${i}-${j}`;
        row.appendChild(tile);
      }
      grid.appendChild(row);
    }

    renderKeyboard();
  }

  function renderKeyboard() {
    const layout = [
      ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
      ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
      ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "DELETE"]
    ];

    keyboard.innerHTML = "";
    layout.forEach(rowKeys => {
      const row = document.createElement("div");
      row.className = "flex gap-1 justify-center w-full my-0.5";

      rowKeys.forEach(key => {
        const btn = document.createElement("button");
        btn.className = "key";
        if (key === "ENTER" || key === "DELETE") {
          btn.classList.add("wide");
        }
        btn.textContent = key === "DELETE" ? "DEL" : key;
        btn.dataset.key = key;

        btn.addEventListener("click", () => handleKeyPress(key));
        row.appendChild(btn);
      });

      keyboard.appendChild(row);
    });
  }

  function handleKeyPress(key) {
    if (isGameOver || isRevealing) return;

    if (key === "ENTER") {
      submitGuess();
    } else if (key === "DELETE" || key === "BACKSPACE") {
      deleteLetter();
    } else if (/^[A-Z]$/.test(key)) {
      addLetter(key);
    }
  }

  document.addEventListener("keydown", (e) => {
    if (gameScreen.classList.contains("hidden")) return;
    const key = e.key.toUpperCase();
    if (key === "ENTER") {
      handleKeyPress("ENTER");
    } else if (key === "BACKSPACE") {
      handleKeyPress("DELETE");
    } else if (/^[A-Z]$/.test(key)) {
      handleKeyPress(key);
    }
  });

  function addLetter(letter) {
    if (currentRow >= 6 || isGameOver || isRevealing) return;

    const emptyIndex = guesses[currentRow].findIndex(c => c === "");
    if (emptyIndex !== -1 && emptyIndex < currentLength) {
      guesses[currentRow][emptyIndex] = letter;
      currentTile = emptyIndex + 1;

      const tile = document.getElementById(`tile-${currentRow}-${emptyIndex}`);
      if (tile) {
        tile.textContent = letter;
        tile.dataset.state = "filled";
      }
    }
  }

  function deleteLetter() {
    if (currentRow >= 6 || isGameOver || isRevealing) return;

    let filledIndex = -1;
    for (let j = currentLength - 1; j >= 0; j--) {
      if (guesses[currentRow][j] !== "") {
        filledIndex = j;
        break;
      }
    }

    if (filledIndex !== -1) {
      guesses[currentRow][filledIndex] = "";
      currentTile = filledIndex;

      const tile = document.getElementById(`tile-${currentRow}-${filledIndex}`);
      if (tile) {
        tile.textContent = "";
        delete tile.dataset.state;
      }
    }
  }

  function submitGuess() {
    if (currentTile < currentLength) {
      showToast("Not enough letters");
      shakeRow(currentRow);
      return;
    }

    const guess = guesses[currentRow].join("");

    if (/(.)\1{2,}/.test(guess)) {
      showToast("Not in word list");
      shakeRow(currentRow);
      return;
    }

    const currentSet = dictionarySet[currentLength];
    if (!currentSet.has(guess)) {
      showToast("Not in word list");
      shakeRow(currentRow);
      return;
    }

    revealGuess(guess);
  }

  function revealGuess(guess) {
    isRevealing = true;
    const targetArr = targetWord.split("");
    const guessArr = guess.split("");
    const statuses = Array(currentLength).fill("absent");

    for (let i = 0; i < currentLength; i++) {
      if (guessArr[i] === targetArr[i]) {
        statuses[i] = "correct";
        targetArr[i] = null;
      }
    }

    for (let i = 0; i < currentLength; i++) {
      if (statuses[i] !== "correct") {
        const targetIndex = targetArr.indexOf(guessArr[i]);
        if (targetIndex !== -1) {
          statuses[i] = "present";
          targetArr[targetIndex] = null;
        }
      }
    }

    for (let i = 0; i < currentLength; i++) {
      const tile = document.getElementById(`tile-${currentRow}-${i}`);
      const keyBtn = document.querySelector(`.key[data-key="${guessArr[i]}"]`);

      setTimeout(() => {
        tile.classList.add("flip");
        tile.dataset.state = statuses[i];

        if (keyBtn) {
          const currentKeyState = keyBtn.dataset.state;
          if (statuses[i] === "correct") {
            keyBtn.dataset.state = "correct";
          } else if (statuses[i] === "present" && currentKeyState !== "correct") {
            keyBtn.dataset.state = "present";
          } else if (statuses[i] === "absent" && !currentKeyState) {
            keyBtn.dataset.state = "absent";
          }
        }
      }, i * 200);
    }

    setTimeout(() => {
      isRevealing = false;

      if (guess === targetWord) {
        showToast(getWinMessage(currentRow));
        isGameOver = true;
      } else if (currentRow === 5) {
        showToast(targetWord);
        isGameOver = true;
      } else {
        currentRow++;
        currentTile = 0;
      }
    }, currentLength * 200 + 100);
  }

  function shakeRow(rowIdx) {
    const row = document.getElementById(`row-${rowIdx}`);
    if (!row) return;
    row.classList.add("shake");
    setTimeout(() => {
      row.classList.remove("shake");
    }, 600);
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => {
      toast.classList.remove("show");
    }, 2000);
  }

  function getWinMessage(row) {
    const msgs = ["Genius!", "Magnificent!", "Impressive!", "Splendid!", "Great!", "Phew!"];
    return msgs[row] || "Well done!";
  }

  helpBtn.addEventListener("click", () => modal.classList.add("open"));
  closeBtn.addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  restartBtn.addEventListener("click", () => {
    initGame();
    showToast("New Word Generated!");
  });

  backBtn.addEventListener("click", showStartScreen);
});