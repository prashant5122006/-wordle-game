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
      "MOUSE", "LION", "HAPPY", "SWEET", "PLUM", "MANGO", "BERRY", "MELON", 
      "OLIVE", "HORSE", "SNAKE", "RABBIT", "GUESS", "MATCH", "SCORE", "LEVEL", 
      "SPEED", "TRAIL", "BOUND", "ROUND", "POUND", "FOUND", "GAUNT", "PLUMP",
      "BLUNT", "SHARP", "GREAT", "GRAND", "SKIRT", "SHIRT", "TOWEL", "PLATE", 
      "SPOON", "FORK", "KNIFE", "SHEET", "BLANK", "OCEAN", "COAST", "SHORE", 
      "POND", "LAKE", "STREAM", "VALLEY", "MOUNT", "PLAIN", "FIELD", "TREE", 
      "GRASS", "ROOTS", "STEAK", "ROAST", "BAKE", "FRY", "BOIL", "COOK", "CHEF", 
      "SERVE", "TASTE", "SMELL", "TOUCH", "SIGHT", "VOICE", "SPEAK", "TALK", 
      "SHOUT", "WHISP", "WRITE", "READ", "TEXT", "PAPER", "PENCIL", "PAINT", 
      "COLOR", "SHADE", "DARK", "BLACK", "WHITE", "RED", "BLUE", "BROWN", "PINK", "GOLD",
      "CHAMP", "PRIDE", "TRACK", "SHIELD", "BLADE", "GHOST", "MAGIC", "GIANT",
      "TOWER", "SCALE", "CHASE", "BRICK", "FENCE", "PLAZA", "CABIN", "MOTOR"
    ],
    6: [
      "ACTION", "BEAUTY", "CASTLE", "DOCTOR", "ENERGY", "FAMILY", "GARDEN",
      "HEALTH", "ISLAND", "JUNGLE", "KNIGHT", "LEMONS", "MARKET", "NATURE",
      "ORANGE", "PLANET", "RECORD", "SILVER", "SPRING", "SUMMER", "TRAVEL",
      "WINTER", "YELLOW", "ZOMBIE", "BOTTLE", "CAMERA", "DOLLAR", "FLOWER",
      "ANIMAL", "BANANA", "BRIDGE", "CANDLE", "DRAGON", "ENGINE", "FOREST", "PURPLE",
      "STREAM", "PLANET", "BURGER", "GALAXY", "GARDEN", "STREAM", "WINDOW", "MIRROR",
      "ARTIST", "BURDEN", "CENTER", "CIRCLE", "COUSIN", "CUSTOM", "DAMAGE", "DANGER",
      "DEBATE", "DESIGN", "DESIRE", "DETAIL", "DEVICE", "DIRTY", "DIVIDE", "DRIVER",
      "EASYLY", "EFFECT", "EFFORT", "EITHER", "ELDEST", "ELEVEN", "EMBODY", "ENABLE",
      "ENDING", "ENERGY", "ENGAGE", "ENGINE", "ENJOY", "ENQUIRY", "ENSURE", "ENTIRE",
      "ESCAPE", "ESTATE", "ETHICS", "EXCEED", "EXCEPT", "EXCUSE", "EXPERT", "EXPORT",
      "EXTEND", "FABRIC", "FACTOR", "FAILED", "FAIRLY", "FALLEN", "FATHER", "FAUCET",
      "FIGURE", "FINISH", "FISCAL", "FLIGHT", "FLYING", "FOLDER", "FORGET", "FORMAL",
      "FORMAT", "FOSTER", "FRENCH", "FRIEND", "FUTURE", "GARAGE", "GATHER", "GENDER",
      "GLANCE", "GLOBAL", "GOLDEN", "GROUND", "GROWTH", "GUITAR", "HAMMER", "HANDLE",
      "HARBOR", "HAVING", "HEATER", "HEIGHT", "HIDDEN", "HOLDER", "HONEST", "HUNGRY",
      "HURRIC", "IMPORT", "INCOME", "INJURY", "INSECT", "INSIDE", "INVEST", "INVITE",
      "IRONIC", "JACKET", "JESUIT", "JOSEPH", "JUNIOR", "KEEPER", "KITTEN", "LADDER",
      "LAPTOP", "LAWYER", "LEADER", "LENGTH", "LESSON", "LETTER", "LIQUID", "LISTEN",
      "LITTLE", "LIVING", "LOCKED", "LOGGER", "LOSSES", "LYRICS", "MAGNET", "MANAGE",
      "MARGIN", "MASTER", "MATRIX", "MATTER", "MEDIAL", "MELODY", "MEMBER", "MEMORY",
      "MENTAL", "MESSEN", "METHOD", "MIDDLE", "MINDED", "MINUTE", "MIRROR", "MOBILE",
      "MODERN", "MODEST", "MODULE", "MOMENT", "MORALS", "MOTHER", "MOTION", "MOTIVE",
      "MURDER", "MUSCLE", "MYSTIC", "NATION", "NATIVE", "NEARLY", "NEEDED", "NEEDLE",
      "NEMESIS", "NETHER", "NEWBORN", "NIGHTS", "NORMAL", "NOTICE", "NUMBER", "OBJECT",
      "OFFICE", "OFFSET", "ONLINE", "OPTION", "ORACLE", "ORIGIN", "OUTPUT", "OXFORD",
      "PACKET", "PALACE", "PARADE", "PARENT", "PARISH", "PARKER", "PARTLY", "PASSEN",
      "PASTOR", "PATENT", "PATROL", "PEANUT", "PEOPLE", "PEPPER", "PERIOD", "PERSON",
      "PHRASE", "PICKUP", "PILLOW", "PILOT", "PIRATE", "PISTOL", "PLAINT", "PLANAR",
      "PLANET", "PLASMA", "PLASTIC", "PLATES", "PLAYER", "PLEASE", "PLEDGE", "PLURAL",
      "POCKET", "POEMIC", "POETRY", "POLICE", "POLICY", "POLISH", "POLITE", "PONTON",
      "POORLY", "POPPLY", "PORTAL", "POSTER", "POTATO", "POULTRY", "POWDER", "PRAISE",
      "PRAYER", "PREACH", "PREFER", "PREFIX", "PRETTY", "PRINCE", "PRISON", "PROFIT",
      "PROMPT", "PROPER", "PROPOS", "PROSED", "PROSVE", "PROVED", "PROVEN", "PUBLIC",
      "PUPILS", "PURGED", "PYRAMID", "PYTHON", "QUARRY", "QUARTZ", "QUEENS", "QUENCH",
      "QUESTS", "QUOTED", "RABBIT", "RACING", "RACISM", "RADARS", "RAIDED", "RAISED",
      "RALLYE", "RAMPS", "RANCHY", "RANDOM", "RANGES", "RATHER", "RATING", "RATIOS",
      "RAVAGE", "RAZORS", "REALLY", "REASON", "REBORN", "RECIPE", "RECORD", "REDUCE",
      "REFORM", "REFUSE", "REGARD", "REGIME", "REGION", "REGRET", "RELATE", "RELIEF",
      "REMAIN", "REMEDI", "REMOTE", "REMOVE", "RENDER", "RENTED", "RENTAL", "REPAIR",
      "REPEAT", "REPORT", "RESCUE", "RESIGN", "RESORT", "RESULT", "RESUME", "RETAIL",
      "RETAIN", "RETINA", "RETURN", "REVEAL", "REVIEW", "REWARD", "RHYTHM", "RIBBON",
      "RICHER", "RIDDLE", "RIFLES", "RIGHTS", "RISING", "RIVAL", "RIVER", "ROBUST",
      "ROCKET", "ROMANS", "ROSTER", "ROTATE", "ROUTED", "ROYALT", "RUBBER", "RUGGED",
      "RUINED", "RULING", "RUNNER", "RUSTIC", "SADDLE", "SAFARI", "SAFETY", "SAILED",
      "SAILER", "SALARY", "SALMON", "SAMPLE", "SAVAGE", "SAVING", "SCALAR", "SCALED",
      "SCARCE", "SCARER", "SCENIC", "SCHEME", "SCHOOL", "SCORED", "SCORES", "SCREEN",
      "SCRIPT", "SEARCH", "SEASON", "SECOND", "SECRET", "SECTOR", "SECURE", "SEEING",
      "SELECT", "SELLER", "SENATE", "SENIOR", "SENSES", "SENSOR", "SEQUEL", "SERIAL",
      "SERIES", "SERVER", "SETTLE", "SEVENTH", "SEVERE", "SHADOW", "SHARES", "SHEET",
      "SHELL", "SHIELD", "SHIFT", "SHINED", "SHINES", "SHOOT", "SHOP", "SHORT", "SHOT",
      "SHOWER", "SHRINK", "SICKER", "SIGNAL", "SILENT", "SILVER", "SIMPLE", "SINGER",
      "SINGLE", "SISTER", "SKETCH", "SLIGHT", "SLOPE", "SMOOTH", "SOCCER", "SOCIAL",
      "SOCKET", "SODIUM", "SOLAR", "SOLVED", "SOURCE", "SPEECH", "SPHERE", "SPIDER",
      "SPIRIT", "SPOKEN", "SPREAD", "SPRING", "SQUARE", "STABLE", "STATUS", "STREAM",
      "STREET", "STRIKE", "STRING", "STRONG", "STUDIO", "SUBMIT", "SUDDEN", "SUFFER",
      "SUMMER", "SUMMIT", "SUNDAY", "SUNSET", "SUPPLY", "SURELY", "SURVEY", "SWITCH",
      "SYMBOL", "SYSTEM", "TABLET", "TACKLE", "TAILOR", "TALENT", "TARGET", "TASTED",
      "TASTES", "TAUGHT", "TENANT", "TENDER", "TENNIS", "TENTHS", "TENURE", "THEORY",
      "THESIS", "THIRTY", "THOUGH", "THROAT", "THRONE", "THROUGH", "TICKET", "TIGER",
      "TIMBER", "TIMING", "TISSUE", "TITLED", "TITLES", "TOASTS", "TOGGLE", "TOMATO",
      "TONGUE", "TOPICS", "TOPPER", "TORQUE", "TOSSES", "TOTALS", "TOUCH", "TOURST",
      "TOWELS", "TOWERS", "TRADER", "TRADED", "TRAGIC", "TRAILS", "TRAINS", "TRAITS",
      "TRANS", "TRASH", "TRAVEL", "TREATY", "TRENDS", "TRIAL", "TRIBAL", "TRICKS",
      "TRIPOD", "TROPHY", "TRUCKS", "TRUSTS", "TRUTHS", "TRYING", "TUESDAY", "TURTLE",
      "TWELVE", "TWENTY", "TYPING", "UNABLE", "UNCLE", "UNIQUE", "UNITED", "UNLESS",
      "UNLIKE", "UPDATE", "UPWARD", "URGENT", "USEFUL", "UTMOST", "UTTERS", "VACANT",
      "VALLEY", "VALVED", "VALVES", "VAPOUR", "VECTOR", "VENDOR", "VERBAL", "VERIFY",
      "VERSED", "VESSEL", "VIABLE", "VICTIM", "VIDEOS", "VIOLIN", "VIRGIN", "VIRTUE",
      "VISION", "VISITA", "VISUAL", "VOCALS", "VOICES", "VOLCAN", "VOLUME", "VOTING",
      "WADERS", "WAGONS", "WAITED", "WAITER", "WALKER", "WALNUT", "WANDER", "WANTED",
      "WARMER", "WARNED", "WASHER", "WASTED", "WATCHE", "WAVING", "WEALTH", "WEAPON",
      "WEARER", "WEEKLY", "WEIGHT", "WELDED", "WFARES", "WHEELS", "WHENCE", "WHISKY",
      "WHITE", "WHOLLY", "WIDELY", "WIDGET", "WIGHT", "WILDLY", "WILLOW", "WINNER",
      "WINTER", "WIRING", "WISDOM", "WIZARD", "WONDER", "WOODEN", "WORKER", "WOULDS",
      "WOUNDS", "WRIGHT", "WRITER", "WRITEN", "YELLOW", "YONDER", "ZENITH", "ZEPHYR"
    ],
    10: [
      "BACKGROUND", "BASKETBALL", "DICTIONARY", "EVERYTHING", "FRIENDSHIP",
      "GOVERNMENT", "LEADERSHIP", "MANAGEMENT", "NEWSPAPER", "PRODUCTION",
      "REVOLUTION", "SUCCESSFUL", "TELEVISION", "UNIVERSITY", "VOLCANOES",
      "ADVERTISING", "AFTERNOON", "AGREEMENT", "AUTHORITY", "BASEBALL",
      "BEDROOMS", "BREAKFAST", "CAMPAIGN", "CHAMPION", "COMMUNITY",
      "COMPARISON", "CONFERENCE", "CONTROLLER", "DANGEROUS", "DECISIONS",
      "DISCOVERY", "DISCUSSION", "DOMINANCE", "EDUCATION", "ELECTION",
      "EMPLOYMENT", "ENGINEERED", "ESTABLISH", "EXECUTIVE", "EXPRESSION",
      "FINANCIAL", "FOUNDATION", "GENERATION", "HAPPINESS", "HISTORICAL",
      "ILLUSTRATE", "IMPORTANCE", "INDIVIDUAL", "INFLUENCE", "INVESTMENT",
      "JOURNALIST", "KNOWLEDGE", "LANDSCAPE", "LITERATURE", "MAINTAINED",
      "MATHEMATICS", "MEMBERSHIP", "MUSHROOMS", "NAVIGATOR", "OBSERVATION",
      "OPERATIONS", "PARLIAMENT", "PERCEPTION", "PHILOSOPHY", "POPULATION",
      "POSSIBILITY", "PRESIDENT", "PROFESSION", "PROJECTION", "PSYCHOLOGY",
      "QUALIFICATION", "RECOGNITION", "REGULATION", "RELATIONSHIP", "REPUTATION",
      "RESTAURANT", "SCHOLARSHIP", "SECURITY", "SETTLEMENT", "SOCIOLOGICAL",
      "STATISTICS", "STRATEGIC", "STRUCTURE", "TECHNOLOGY", "TEMPERATURE",
      "TRADITIONAL", "UNDERSTAND", "VALIDATION", "VIBRATIONS", "VISIBILITY"
    ]
  };

  const VALID_DICTIONARY_5 = [...TARGET_WORDS[5]];
  const VALID_DICTIONARY_6 = [...TARGET_WORDS[6]];
  const VALID_DICTIONARY_10 = [...TARGET_WORDS[10]];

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

    const guess = guesses[currentRow].join("");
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

  // Restart Button - Removes focus immediately on click so Enter goes to the game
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