document.addEventListener("DOMContentLoaded", () => {
  const TARGET_WORDS = {
    5: [
      "SOUND", "WEARY", "PILLS", "VAGUE", "APPLE", "BEACH", "BRAIN", "BREAD", "BRUSH",
      "CHAIR", "CHEST", "CLOCK", "CLOUD", "DANCE", "DREAM", "DRIVE", "EARTH",
      "FLAME", "FRUIT", "GLASS", "GREEN", "HEART", "HOUSE", "JUICE", "LIGHT",
      "MONEY", "MUSIC", "PARTY", "PLANT", "RADIO", "RIVER", "SMILE", "SPACE",
      "STONE", "TABLE", "TRAIN", "WATER", "WORLD", "YOUTH", "ZEBRA", "SMART",
      "CRANE", "SLATE", "AUDIO", "ADIEU", "RAISE", "ARISE", "TIGER", "CANDY",
      "STORM", "SHINE", "SHARK", "WHALE", "POWER", "GRAPE", "LEMON", "PEACH",
      "SLEEP", "WATCH", "PHONE", "SUGAR", "FLOUR", "SPICE", "CHIPS", "SALAD",
      "SOUPS", "PIZZA", "HOTEL", "MOTEL", "PILOT", "BUSES", "CARDS", "GAMES",
      "BOOKS", "NOVEL", "STORY", "FILMS", "VIDEO", "PHOTO", "PIANO", "DRUMS",
      "LAUGH", "CLEAN", "DIRTY", "FRESH", "STALE", "QUICK", "HEAVY", "EMPTY",
      "TIGHT", "LOOSE", "THICK", "SHAPE", "PIECE", "PARTS", "ITEMS",
      "GOODS", "STUFF", "TODAY", "TOWER", "NIGHT", "WEEKS", "MONTH", "YEARS",
      "HOURS", "TICKS", "ALARM", "VALID", "DROWN", "FLOOD", "STREAM", "BROOK", 
      "LAKES", "OCEAN", "COAST", "SHORE", "MOUNT", "PLAIN", "FIELD", "GRASS", 
      "ROOTS", "STEAK", "ROAST", "SERVE", "TASTE", "SMELL", "TOUCH", "SIGHT", 
      "VOICE", "SPEAK", "SHOUT", "WRITE", "PAPER", "PAINT", "COLOR", "SHADE", 
      "BLACK", "WHITE", "BROWN", "CLONE", "MOUSE", "HAPPY", "SWEET", "MANGO", 
      "BERRY", "MELON", "OLIVE", "HORSE", "SNAKE", "GUESS", "MATCH", "SCORE", 
      "LEVEL", "SPEED", "TRAIL", "BOUND", "ROUND", "POUND", "FOUND", "GAUNT", 
      "PLUMP", "BLUNT", "SHARP", "GREAT", "GRAND", "SKIRT", "SHIRT", "TOWEL", 
      "PLATE", "SPOON", "KNIFE", "SHEET", "BLANK", "FIGHT", "RIGHT", "MIGHT", "HIGHT"
    ],
    6: [
      "ACTION", "BEAUTY", "CASTLE", "DOCTOR", "ENERGY", "FAMILY", "GARDEN",
      "HEALTH", "ISLAND", "JUNGLE", "KNIGHT", "LEMONS", "MARKET", "NATURE",
      "ORANGE", "PLANET", "RECORD", "SILVER", "SPRING", "SUMMER", "TRAVEL",
      "WINTER", "YELLOW", "ZOMBIE", "BOTTLE", "CAMERA", "DOLLAR", "FLOWER",
      "ANIMAL", "BANANA", "BRIDGE", "CANDLE", "DRAGON", "ENGINE", "FOREST", "PURPLE",
      "SCHOOL", "FRIEND", "PARENT", "BROTHER", "SISTER", "WORKER", "PERSON", "PEOPLE",
      "COLUMN", "STREET", "CORNER", "AVENUE", "GROUND", "WINDOW", "MIRROR",
      "PILLOW", "BLANKET", "CARPET", "KITCHEN", "BALCONY", "GARAGE", "CLOSET",
      "POCKET", "WALLET", "TICKET", "OFFICE", "LAPTOP", "TABLET", "SCREEN", "BUTTON",
      "SWITCH", "SOCKET", "CHARGE", "REMOTE", "SPEAKER", "VOLUME", "PLAYER",
      "CINEMA", "POSTER", "LETTER", "PACKET", "PARCEL", "SIMPLE", "BETTER",
      "LITTLE", "RATHER", "ALMOST", "ALWAYS", "BEFORE", "DURING", "AROUND", "WITHIN", "BRIGHT","GLOWING" 
    ],
    10: [
      "BACKGROUND", "BASKETBALL", "DICTIONARY", "EVERYTHING", "FRIENDSHIP",
      "GOVERNMENT", "LEADERSHIP", "MANAGEMENT", "NEWSPAPER", "PRODUCTION",
      "REVOLUTION", "SUCCESSFUL", "TELEVISION", "UNIVERSITY", "VOLCANOES",
      "APPLIANCE", "BREAKFAST", "COMMUNITY", "DEPARTMENT", "EMPLOYMENT",
      "FOUNDATION", "GENERATION", "INSPECTION", "JOURNALIST", "LABORATORY",
      "MATHEMATICS", "OBSERVATORY", "PHOTOGRAPH", "RESTAURANT", "SUPERMARKET",
      "TECHNOLOGY", "UNDERSTAND", "VEGETARIAN", "WATERPROOF", "BEDROOMS",
      "CLASSROOMS", "ELEVATORS", "FURNITURES", "GUITARS", "HEADPHONES",
      "INTERNETS", "KEYBOARDS", "LIGHTBULBS", "MICROWAVES", "NOTEBOOKS",
      "ORGANIZERS", "PROJECTORS", "STATIONERY", "UMBRELLAS", "VENTILATOR", "ZIPPERBAGS"
    ]
  };

  const VALID_DICTIONARY_5 = [
    "MOUSE", "HAPPY", "SWEET", "MANGO", "BERRY", "MELON", 
    "OLIVE", "HORSE", "SNAKE", "GUESS", "MATCH", "SCORE", "LEVEL", 
    "SPEED", "TRAIL", "BOUND", "ROUND", "POUND", "FOUND", "GAUNT", "PLUMP", 
    "BLUNT", "SHARP", "GREAT", "GRAND", "SKIRT", "SHIRT", "TOWEL", "PLATE", 
    "SPOON", "KNIFE", "SHEET", "BLANK", "OCEAN", "COAST", "SHORE", 
    "MOUNT", "PLAIN", "FIELD", "GRASS", "ROOTS", "STEAK", "ROAST", 
    "SERVE", "TASTE", "SMELL", "TOUCH", "SIGHT", "VOICE", "SPEAK", 
    "SHOUT", "WRITE", "PAPER", "PAINT", "COLOR", "SHADE", 
    "BLACK", "WHITE", "BROWN", "SOUND", "WEARY", "PILLS", "VAGUE", "APPLE", 
    "BEACH", "BRAIN", "BREAD", "BRUSH", "CHAIR", "CHEST", "CLOCK", "CLOUD", 
    "DANCE", "DREAM", "DRIVE", "EARTH", "FLAME", "FRUIT", "GLASS", "GREEN", 
    "HEART", "HOUSE", "JUICE", "LIGHT", "MONEY", "MUSIC", "PARTY", "PLANT", 
    "RADIO", "RIVER", "SMILE", "SPACE", "STONE", "TABLE", "TRAIN", "WATER", 
    "WORLD", "YOUTH", "ZEBRA", "SMART", "CRANE", "SLATE", "AUDIO", "ADIEU", 
    "RAISE", "ARISE", "TIGER", "CANDY", "STORM", "SHINE", "SHARK", "WHALE", 
    "POWER", "GRAPE", "LEMON", "PEACH", "CLEAN", "DIRTY", "FRESH", "STALE", 
    "QUICK", "HEAVY", "EMPTY", "TIGHT", "LOOSE", "THICK", "SHAPE", 
    "PIECE", "PARTS", "ITEMS", "GOODS", "STUFF", "TODAY", "NIGHT", "WEEKS", 
    "MONTH", "YEARS", "HOURS", "TICKS", "ALARM"
  ];

  const VALID_DICTIONARY_6 = [
    "ACTION", "BEAUTY", "CASTLE", "DOCTOR", "ENERGY", "FAMILY", "GARDEN",
    "HEALTH", "ISLAND", "JUNGLE", "KNIGHT", "LEMONS", "MARKET", "NATURE",
    "ORANGE", "PLANET", "RECORD", "SILVER", "SPRING", "SUMMER", "TRAVEL",
    "WINTER", "YELLOW", "ZOMBIE", "BOTTLE", "CAMERA", "DOLLAR", "FLOWER",
    "ANIMAL", "BANANA", "BRIDGE", "CANDLE", "DRAGON", "ENGINE", "FOREST", "PURPLE",
    "FRIEND", "PARENT", "SCHOOL", "PERSON", "STREET", "CORNER", "AVENUE", "GROUND",
    "WINDOW", "MIRROR", "PILLOW", "BLANKET", "CARPET", "KITCHEN", "BALCONY", "GARAGE",
    "CLOSET", "POCKET", "WALLET", "TICKET", "OFFICE", "LAPTOP", "TABLET", "SCREEN",
    "BUTTON", "SWITCH", "SOCKET", "CHARGE", "REMOTE", "SPEAKER", "VOLUME", "PLAYER",
    "CINEMA", "POSTER", "LETTER", "PACKET", "PARCEL", "SIMPLE", "BETTER", 
    "LITTLE", "RATHER", "ALMOST", "ALWAYS", "BEFORE", "DURING", "AROUND", "WITHIN"
  ];

  const VALID_DICTIONARY_10 = [
    "BACKGROUND", "BASKETBALL", "DICTIONARY", "EVERYTHING", "FRIENDSHIP",
    "GOVERNMENT", "LEADERSHIP", "MANAGEMENT", "NEWSPAPER", "PRODUCTION",
    "REVOLUTION", "SUCCESSFUL", "TELEVISION", "UNIVERSITY", "VOLCANOES",
    "APPLIANCE", "BREAKFAST", "COMMUNITY", "DEPARTMENT", "EMPLOYMENT",
    "FOUNDATION", "GENERATION", "INSPECTION", "JOURNALIST", "LABORATORY",
    "MATHEMATICS", "OBSERVATORY", "PHOTOGRAPH", "RESTAURANT", "SUPERMARKET",
    "TECHNOLOGY", "UNDERSTAND", "VEGETARIAN", "WATERPROOF", "BEDROOMS",
    "CLASSROOMS", "ELEVATORS", "FURNITURES", "GUITARS", "HEADPHONES",
    "INTERNETS", "KEYBOARDS", "LIGHTBULBS", "MICROWAVES", "NOTEBOOKS",
    "ORGANIZERS", "PROJECTORS", "STATIONERY", "UMBRELLAS", "VENTILATOR", "ZIPPERBAGS"
  ];

  const dictionarySet = {
    5: new Set([...TARGET_WORDS[5], ...VALID_DICTIONARY_5]),
    6: new Set([...TARGET_WORDS[6], ...VALID_DICTIONARY_6]),
    10: new Set([...TARGET_WORDS[10], ...VALID_DICTIONARY_10])
  };

  let currentLength = 5;
  let currentRow = 0;
  let currentTile = 0;
  let targetWord = "";
  let isGameOver = false;
  let isRevealing = false;
  let guesses = [];

  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const grid = document.getElementById("grid");
  const keyboard = document.getElementById("keyboard");
  const toast = document.getElementById("toast");
  const modal = document.getElementById("modal");

  // Mode Selection Listeners
  document.querySelectorAll(".mode-btn").forEach(button => {
    button.addEventListener("click", () => {
      const length = parseInt(button.dataset.length, 10);
      button.blur(); // Remove focus outline
      startGame(length);
    });
  });

  function startGame(length) {
    currentLength = length;
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    document.getElementById("modal-subtitle").textContent = `Guess the ${length}-letter Wordle in 6 tries.`;
    
    grid.className = `grid gap-1.5 w-full ${length === 10 ? "max-w-[440px]" : "max-w-[350px]"}`;
    initGame();
  }

  function initGame() {
    isGameOver = false;
    isRevealing = false;
    currentRow = 0;
    currentTile = 0;

    const wordPool = TARGET_WORDS[currentLength];
    targetWord = wordPool[Math.floor(Math.random() * wordPool.length)];
    guesses = Array.from({ length: 6 }, () => Array(currentLength).fill(""));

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
        btn.className = `key ${key === "ENTER" || key === "DELETE" ? "wide" : ""}`;
        btn.textContent = key === "DELETE" ? "DEL" : key;
        btn.dataset.key = key;
        btn.addEventListener("click", () => {
          btn.blur(); // Prevent virtual key from keeping focus
          handleKeyPress(key);
        });
        row.appendChild(btn);
      });
      keyboard.appendChild(row);
    });
  }

  function handleKeyPress(key) {
    if (isGameOver || isRevealing) return;
    if (key === "ENTER") submitGuess();
    else if (key === "DELETE" || key === "BACKSPACE") deleteLetter();
    else if (/^[A-Z]$/.test(key)) addLetter(key);
  }

  document.addEventListener("keydown", (e) => {
    if (gameScreen.classList.contains("hidden")) return;
    const key = e.key.toUpperCase();
    if (key === "ENTER" || key === "BACKSPACE" || /^[A-Z]$/.test(key)) {
      handleKeyPress(key);
    }
  });

  function addLetter(letter) {
    if (currentRow >= 6 || currentTile >= currentLength || isGameOver || isRevealing) return;

    guesses[currentRow][currentTile] = letter;
    const tile = document.getElementById(`tile-${currentRow}-${currentTile}`);
    if (tile) {
      tile.textContent = letter;
      tile.dataset.state = "filled";
    }
    currentTile++;
  }

  function deleteLetter() {
    if (currentRow >= 6 || currentTile <= 0 || isGameOver || isRevealing) return;

    currentTile--;
    guesses[currentRow][currentTile] = "";
    const tile = document.getElementById(`tile-${currentRow}-${currentTile}`);
    if (tile) {
      tile.textContent = "";
      delete tile.dataset.state;
    }
  }

  function submitGuess() {
    if (currentTile < currentLength) {
      triggerError("Not enough letters");
      return;
    }

    const guess = guesses[currentRow].join("").toUpperCase();
    if (/(.)\1{2,}/.test(guess) || !dictionarySet[currentLength].has(guess)) {
      triggerError("Not in word list");
      return;
    }

    revealGuess(guess);
  }

  function triggerError(msg) {
    showToast(msg);
    const row = document.getElementById(`row-${currentRow}`);
    if (row) {
      row.classList.add("shake");
      setTimeout(() => row.classList.remove("shake"), 600);
    }
  }

  function revealGuess(guess) {
    isRevealing = true;
    const targetArr = targetWord.split("");
    const guessArr = guess.split("");
    const statuses = Array(currentLength).fill("absent");

    guessArr.forEach((char, i) => {
      if (char === targetArr[i]) {
        statuses[i] = "correct";
        targetArr[i] = null;
      }
    });

    guessArr.forEach((char, i) => {
      if (statuses[i] !== "correct") {
        const targetIndex = targetArr.indexOf(char);
        if (targetIndex !== -1) {
          statuses[i] = "present";
          targetArr[targetIndex] = null;
        }
      }
    });

    guessArr.forEach((char, i) => {
      const tile = document.getElementById(`tile-${currentRow}-${i}`);
      const keyBtn = document.querySelector(`.key[data-key="${char}"]`);

      setTimeout(() => {
        tile.classList.add("flip");
        tile.dataset.state = statuses[i];

        if (keyBtn) {
          const state = keyBtn.dataset.state;
          if (statuses[i] === "correct") keyBtn.dataset.state = "correct";
          else if (statuses[i] === "present" && state !== "correct") keyBtn.dataset.state = "present";
          else if (statuses[i] === "absent" && !state) keyBtn.dataset.state = "absent";
        }
      }, i * 200);
    });

    setTimeout(() => {
      isRevealing = false;
      if (guess === targetWord) {
        showToast(["Genius!", "Magnificent!", "Impressive!", "Splendid!", "Great!", "Phew!"][currentRow] || "Well done!");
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

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  }

  // Modal & Control Handlers
  document.getElementById("help-btn").addEventListener("click", (e) => {
    e.currentTarget.blur();
    modal.classList.add("open");
  });
  document.getElementById("close-modal").addEventListener("click", () => modal.classList.remove("open"));
  modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });

  // Restart Button - Removes focus (white box) immediately on click so Enter goes to the game
  document.getElementById("restart-btn").addEventListener("click", (e) => {
    e.currentTarget.blur(); 
    initGame();
    showToast("New Word Generated!");
  });
  
  document.getElementById("back-btn").addEventListener("click", (e) => {
    e.currentTarget.blur();
    gameScreen.classList.add("hidden");
    startScreen.classList.remove("hidden");
  });
});