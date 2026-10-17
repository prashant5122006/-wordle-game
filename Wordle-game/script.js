document.addEventListener("DOMContentLoaded", () => {
  const WORDS_DATABASE = {
    5: [
      { word: "SOUND", hint: "Vibrations traveling through air, or showing solid judgment/health." },
      { word: "PILLS", hint: "Small solid masses of medicine taken by mouth." },
      { word: "APPLE", hint: "A round edible fruit with red, green, or yellow skin." },
      { word: "BEACH", hint: "A pebbly or sandy shore by the ocean or lake." },
      { word: "BRAIN", hint: "An organ of soft nervous tissue inside the skull, or intellect." },
      { word: "BREAD", hint: "Food made of flour, water, and yeast baked together." },
      { word: "BRUSH", hint: "An implement with bristles, or light touching/grazing." },
      { word: "CHAIR", hint: "A seat for one person, or the officer presiding over a meeting." },
      { word: "CHEST", hint: "The front part of the body, or a large strong box for storage." },
      { word: "CLOCK", hint: "A mechanical or electrical device for measuring time." },
      { word: "CLOUD", hint: "A visible mass of condensed water vapor floating in the atmosphere." },
      { word: "DANCE", hint: "Move rhythmically to music, or a formal social gathering." },
      { word: "DREAM", hint: "Series of thoughts during sleep, or a cherished ambition." },
      { word: "DRIVE", hint: "Operate a motor vehicle, or an innate urge/motivation." },
      { word: "EARTH", hint: "The planet on which we live, or soil/ground." },
      { word: "FLAME", hint: "Hot glowing body of ignited gas, or intense passion." },
      { word: "FRUIT", hint: "The sweet edible seed-bearing part of a plant." },
      { word: "GLASS", hint: "A transparent solid material, or a container used for drinking." },
      { word: "GREEN", hint: "The color of growing foliage, or youthful/inexperienced." },
      { word: "HEART", hint: "An organ that pumps blood, or the central core of something." },
      { word: "HOUSE", hint: "A building for human habitation, or a legislative assembly." },
      { word: "JUICE", hint: "The liquid expressed from fruit or vegetables." },
      { word: "LIGHT", hint: "Illumination from the sun or a lamp, or lacking heavy weight." },
      { word: "MONEY", hint: "A medium of exchange in the form of coins and banknotes." },
      { word: "MUSIC", hint: "Vocal or instrumental sounds combined in a harmonious way." },
      { word: "PARTY", hint: "A social gathering, or a political organization." },
      { word: "PLANT", hint: "A living organism growing in earth, or a factory/industrial site." },
      { word: "RADIO", hint: "Transmission and reception of electromagnetic waves for sound." },
      { word: "RIVER", hint: "A large natural stream of water flowing in a channel." },
      { word: "SMILE", hint: "A pleased expression on the face with upturned mouth corners." },
      { word: "SPACE", hint: "A continuous area or expanse, or the physical universe beyond Earth." },
      { word: "STONE", hint: "Hard solid non-metallic mineral matter, or a unit of weight." },
      { word: "TABLE", hint: "A piece of furniture with a flat top, or a grid of data." },
      { word: "TRAIN", hint: "A series of connected railway cars, or to teach/exercise." },
      { word: "WATER", hint: "A transparent, odorless liquid forming seas, lakes, and rain." },
      { word: "WORLD", hint: "The Earth with all its countries, inhabitants, and natural features." },
      { word: "YOUTH", hint: "The period between childhood and adult age." },
      { word: "SMART", hint: "Having or showing quick intelligence, or a sharp stinging pain." },
      { word: "AUDIO", hint: "Sound, especially when recorded, transmitted, or reproduced." },
      { word: "TIGER", hint: "A large striped carnivorous feline mammal of Asia." },
      { word: "CANDY", hint: "A sweet food made with sugar or chocolate." },
      { word: "SHARK", hint: "A large marine fish with sharp teeth, or a predatory person." },
      { word: "POWER", hint: "The ability to do something, electrical energy, or authority." },
      { word: "LEMON", hint: "A yellow oval citrus fruit, or a defective product." },
      { word: "MOUSE", hint: "A small rodent, or a hand-held computer input device." },
      { word: "HAPPY", hint: "Feeling or showing pleasure, contentment, or joy." },
      { word: "SWEET", hint: "Having the pleasant taste of sugar, or charming and endearing." },
      { word: "MANGO", hint: "A fleshy yellowish-red tropical fruit with a hard stone." },
      { word: "BERRY", hint: "A small juicy fleshy fruit without a stone." },
      { word: "MELON", hint: "A large round fruit with sweet juicy flesh and many seeds." },
      { word: "HORSE", hint: "A large solid-hoofed herbivorous domesticated mammal." },
      { word: "SNAKE", hint: "A long limbless reptile that moves with a sliding motion." },
      { word: "RABBIT", hint: "A burrowing gregarious plant-eating mammal with long ears." },
      { word: "MATCH", hint: "A slender piece of wood tipped with flammable chemical, or a contest." },
      { word: "SCORE", hint: "The number of points made in a game, or a set of twenty." },
      { word: "LEVEL", hint: "A horizontal plane, or an even height/rank." },
      { word: "SPEED", hint: "The rate at which someone or something moves." },
      { word: "TRAIL", hint: "A mark or path left by something, or to follow behind." },
      { word: "BOUND", hint: "Tied up, heading in a specific direction, or a leaping movement." },
      { word: "ROUND", hint: "Shaped like a circle/sphere, or a stage in a competition." },
      { word: "POUND", hint: "A unit of weight, currency in the UK, or to strike heavily." },
      { word: "FOUND", hint: "Discovered by chance, or to establish/orient." },
      { word: "SHARP", hint: "Having a thin edge or fine point, or distinct and quick-witted." },
      { word: "GREAT", hint: "Of an extent or amount considerably above normal, or eminent." },
      { word: "GRAND", hint: "Magnificent and imposing, or a thousand dollars." },
      { word: "SHIRT", hint: "A garment for the upper body with buttons and sleeves." },
      { word: "TOWEL", hint: "An absorbent cloth used for drying hands or body." },
      { word: "PLATE", hint: "A flat dish for food, or a thin sheet of metal/glass." },
      { word: "KNIFE", hint: "A cutting instrument with a sharp blade attached to a handle." },
      { word: "BLANK", hint: "Without writing or print, or lacking expression/memory." },
      { word: "OCEAN", hint: "A very large expanse of sea surrounding land masses." },
      { word: "PLAIN", hint: "Not decorated or elaborate, or a large area of flat land." },
      { word: "FIELD", hint: "An area of open land, or a sphere of academic study." },
      { word: "GRASS", hint: "Short green vegetation with narrow leaves eaten by cattle." },
      { word: "ROOTS", hint: "The underground part of a plant, or deep family origins." },
      { word: "STEAK", hint: "A high-quality cut of meat or thick slice of fish." },
      { word: "ROAST", hint: "Cook in an oven, or criticize humorously." },
      { word: "TASTE", hint: "The sensation of flavor perceived in the mouth." },
      { word: "SMELL", hint: "Perceive or detect odor through the nose." },
      { word: "TOUCH", hint: "Come into contact with physically, or a small trace." },
      { word: "VOICE", hint: "The sound produced in human larynxes for speech." },
      { word: "SPEAK", hint: "Say something in order to convey information or feelings." },
      { word: "SHOUT", hint: "Utter a loud call or cry expressing excitement/anger." },
      { word: "WRITE", hint: "Mark letters or words on a surface with a pen/pencil." },
      { word: "PAPER", hint: "Material manufactured in thin sheets from wood pulp." },
      { word: "PAINT", hint: "A colored substance applied to a surface with a brush." },
      { word: "COLOR", hint: "The property possessed by an object of producing visual sensations." },
      { word: "SHADE", hint: "Comparative darkness caused by shelter from sunlight." },
      { word: "BLACK", hint: "The darkest color, resulting from the absence or complete absorption of light." },
      { word: "WHITE", hint: "The lightest color, reflecting all visible rays of light." },
      { word: "BROWN", hint: "A composite color produced by mixing red, yellow, and black." },
      { word: "CHAMP", hint: "Short for champion, or chew noisily." },
      { word: "PRIDE", hint: "Deep pleasure derived from achievements, or a group of lions." },
      { word: "TRACK", hint: "A rough path or trail, or to follow movements." },
      { word: "BLADE", hint: "The flat cutting edge of a knife/sword, or a leaf of grass." },
      { word: "GHOST", hint: "An apparition of a dead person, or to cut off communication." },
      { word: "MAGIC", hint: "The power of influencing events using supernatural forces." },
      { word: "GIANT", hint: "A mythical being of human form but superhuman size." },
      { word: "TOWER", hint: "A tall narrow building, or to rise high above." },
      { word: "SCALE", hint: "A weighing instrument, skin plates on fish, or relative size." },
      { word: "CHASE", hint: "Pursue in order to catch or catch up with." },
      { word: "BRICK", hint: "A small rectangular block of fired clay used in building." },
      { word: "FENCE", hint: "A barrier enclosing an area, or to practice swordplay." },
      { word: "PLAZA", hint: "A public square or open space in a city." },
      { word: "CABIN", hint: "A small shelter or house built of wood, or airplane compartment." },
      { word: "MOTOR", hint: "A machine producing motion or power." },
      { word: "CLONE", hint: "An exact duplicate or biological copy." },
      { word: "HELLO", hint: "A greeting or expression of goodwill." },
      { word: "JOKER", hint: "A person who jokes, or a playing card." },
      { word: "NOICE", hint: "Slang expressing approval, excitement, or enthusiasm." },
      { word: "ANGEL", hint: "A spiritual being believed to act as an attendant or messenger of God." },
      { word: "BEAST", hint: "A large or dangerous four-footed wild animal." },
      { word: "BLAST", hint: "A destructive wave of highly compressed air, or an explosion." },
      { word: "BRAVE", hint: "Ready to face and endure danger or pain; showing courage." },
      { word: "CROWN", hint: "A traditional ornamental headdress worn by a monarch." },
      { word: "HONEY", hint: "A sweet, sticky yellowish-brown fluid made by bees." },
      { word: "NIGHT", hint: "The period of darkness in each 24 hours from sunset to sunrise." },
      { word: "PILOT", hint: "A person who operates the flying controls of an aircraft." },
      { word: "QUEEN", hint: "The female ruler of an independent state or monarch." },
      { word: "ROBOT", hint: "A machine capable of carrying out a complex series of actions automatically." },
      { word: "STORM", hint: "A violent disturbance of the atmosphere with strong winds and rain." },
      { word: "ALARM", hint: "A signal, sound, or device warning of danger." },
      { word: "ARROW", hint: "A weapon shot from a bow with a pointed tip." },
      { word: "BLOOM", hint: "A flower or the state of flowering." },
      { word: "CHIEF", hint: "A leader or ruler of a group or organization." },
      { word: "FROST", hint: "A deposit of small white ice crystals formed on ground." },
      { word: "ROYAL", hint: "Having the status of a king or queen or member of family." }
    ],
    6: [
      { word: "ACTION", hint: "The process of doing something to achieve an aim." },
      { word: "BEAUTY", hint: "A combination of qualities that pleases the aesthetic senses." },
      { word: "CASTLE", hint: "A large fortified building or a rook piece in chess." },
      { word: "DOCTOR", hint: "A qualified practitioner of medicine, or to alter/falsify." },
      { word: "ENERGY", hint: "The strength and vitality required for sustained physical activity." },
      { word: "FAMILY", hint: "A group consisting of parents and children living together." },
      { word: "GARDEN", hint: "A piece of ground used for growing flowers, fruit, or vegetables." },
      { word: "HEALTH", hint: "The state of being free from illness or injury." },
      { word: "ISLAND", hint: "A piece of land surrounded by water." },
      { word: "JUNGLE", hint: "An area of land overgrown with dense forest and tangled vegetation." },
      { word: "KNIGHT", hint: "A horseman serving a lord, or a L-shaped moving chess piece." },
      { word: "LEMONS", hint: "Yellow oval citrus fruits with acidic juice." },
      { word: "MARKET", hint: "A regular gathering of people for the purchase and sale of provisions." },
      { word: "NATURE", hint: "The physical world collectively including plants, animals, and landscapes." },
      { word: "ORANGE", hint: "A round juicy citrus fruit, or a color between red and yellow." },
      { word: "PLANET", hint: "A celestial body moving in an elliptical orbit around a star." },
      { word: "RECORD", hint: "A thin plastic disc with sound grooves, or an official document." },
      { word: "SILVER", hint: "A shiny greyish-white precious metallic element." },
      { word: "SPRING", hint: "The season after winter, or a resilient coil of metal." },
      { word: "SUMMER", hint: "The warmest season of the year, between spring and autumn." },
      { word: "TRAVEL", hint: "Make a journey, typically of some length or distance." },
      { word: "WINTER", hint: "The coldest season of the year." },
      { word: "YELLOW", hint: "The color of ripe lemons or sunflowers." },
      { word: "ZOMBIE", hint: "A corpse imagined to be revived by witchcraft or virus." }
    ],
    10: [
      { word: "BACKGROUND", hint: "The area or scenery behind the main object, or a person's experience." },
      { word: "BASKETBALL", hint: "A game played between two teams of five players who score by tossing ball." },
      { word: "DICTIONARY", hint: "A book or electronic resource that lists words and their meanings." },
      { word: "EVERYTHING", hint: "All things; all the things of a group or class." },
      { word: "FRIENDSHIP", hint: "The emotions or conduct of friends; state of being friends." },
      { word: "GOVERNMENT", hint: "The governing body of a nation, state, or community." },
      { word: "LEADERSHIP", hint: "The action of leading a group of people or an organization." },
      { word: "MANAGEMENT", hint: "The process of dealing with or controlling things or people." },
      { word: "NEWSPAPER", hint: "A printed publication consisting of folded unstapled sheets containing news." },
      { word: "PRODUCTION", hint: "The action of making or manufacturing from components or raw materials." }
    ]
  };

  const dictionarySet = {
    5: new Set(WORDS_DATABASE[5].map(item => item.word)),
    6: new Set(WORDS_DATABASE[6].map(item => item.word)),
    10: new Set(WORDS_DATABASE[10].map(item => item.word))
  };

  let currentLength = 5;
  let currentRow = 0;
  let currentTile = 0;
  let targetWord = "";
  let targetHint = "";
  let isGameOver = false;
  let isRevealing = false;
  let guesses = [];

  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const grid = document.getElementById("grid");
  const keyboard = document.getElementById("keyboard");
  const toast = document.getElementById("toast");
  const modal = document.getElementById("modal");
  const hintModal = document.getElementById("hint-modal");
  const hintContent = document.getElementById("hint-content");

  document.querySelectorAll(".mode-btn").forEach(button => {
    button.addEventListener("click", () => {
      const length = parseInt(button.dataset.length, 10);
      button.blur();
      startGame(length);
    });
  });

  function startGame(length) {
    currentLength = length;
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");
    const subtitle = document.getElementById("modal-subtitle");
    if (subtitle) {
      subtitle.textContent = `Guess the ${length}-letter Wordle in 6 tries.`;
    }
    grid.className = `grid gap-1.5 w-full ${length === 10 ? "max-w-[440px]" : "max-w-[350px]"}`;
    initGame();
  }

  function initGame() {
    isGameOver = false;
    isRevealing = false;
    currentRow = 0;
    currentTile = 0;

    // Filter database to strictly match current length (5, 6, or 10)
    const wordPool = (WORDS_DATABASE[currentLength] || []).filter(item => item.word.length === currentLength);
    const selectedObj = wordPool[Math.floor(Math.random() * wordPool.length)];
    targetWord = selectedObj.word;
    targetHint = selectedObj.hint;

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
          btn.blur();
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

  async function isValidMeaningfulWord(word) {
    if (dictionarySet[currentLength] && dictionarySet[currentLength].has(word)) return true;

    const allSameCharRegex = new RegExp(`^([A-Z])\\1{${currentLength - 1}}$`);
    if (allSameCharRegex.test(word)) return false;

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 1500);

    try {
      const apiPromises = [
        fetch(`https://api.datamuse.com/words?sp=${word.toLowerCase()}&max=1`, { signal: controller.signal })
          .then(async res => {
            if (!res.ok) throw new Error();
            const data = await res.json();
            return data.length > 0 && data[0].word.toUpperCase() === word;
          }),
        fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word.toLowerCase()}`, { signal: controller.signal })
          .then(res => res.ok)
      ];

      const isValid = await Promise.any(apiPromises).catch(() => false);
      clearTimeout(timeoutId);

      if (isValid) {
        if (dictionarySet[currentLength]) {
          dictionarySet[currentLength].add(word);
        }
        return true;
      }
    } catch (e) {
      clearTimeout(timeoutId);
    }

    return false;
  }

  async function submitGuess() {
    if (currentTile < currentLength) {
      triggerError("Not enough letters");
      return;
    }

    const guess = guesses[currentRow].join("");

    if (guess.length !== currentLength) {
      triggerError("Not enough letters");
      return;
    }

    const isValid = await isValidMeaningfulWord(guess);
    if (!isValid) {
      triggerError("Invalid word");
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
        if (tile) {
          tile.classList.add("flip");
          tile.dataset.state = statuses[i];
        }

        if (keyBtn) {
          const currentState = keyBtn.dataset.state;
          if (statuses[i] === "correct") {
            keyBtn.dataset.state = "correct";
          } else if (statuses[i] === "present" && currentState !== "correct") {
            keyBtn.dataset.state = "present";
          } else if (statuses[i] === "absent" && !currentState) {
            keyBtn.dataset.state = "absent";
          }
        }
      }, i * 200);
    });

    setTimeout(() => {
      isRevealing = false;
      if (guess === targetWord) {
        showToast(`Correct word: ${targetWord}`);
        isGameOver = true;
      } else if (currentRow === 5) {
        showToast(`Correct word: ${targetWord}`);
        isGameOver = true;
      } else {
        currentRow++;
        currentTile = 0;
      }
    }, currentLength * 200 + 100);
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 4000);
  }

  const hintBtn = document.getElementById("hint-btn");
  if (hintBtn) {
    hintBtn.addEventListener("click", (e) => {
      e.currentTarget.blur();
      if (hintModal) {
        hintContent.innerHTML = `<p class="text-gray-300 leading-relaxed font-medium">${targetHint}</p>`;
        hintModal.classList.add("open");
      }
    });
  }

  const closeHintModal = document.getElementById("close-hint-modal");
  if (closeHintModal) {
    closeHintModal.addEventListener("click", () => {
      if (hintModal) hintModal.classList.remove("open");
    });
  }

  if (hintModal) {
    hintModal.addEventListener("click", (e) => {
      if (e.target === hintModal) hintModal.classList.remove("open");
    });
  }

  const helpBtn = document.getElementById("help-btn");
  if (helpBtn) {
    helpBtn.addEventListener("click", (e) => {
      e.currentTarget.blur();
      if (modal) modal.classList.add("open");
    });
  }

  const closeModal = document.getElementById("close-modal");
  if (closeModal) {
    closeModal.addEventListener("click", () => modal.classList.remove("open"));
  }

  if (modal) {
    modal.addEventListener("click", (e) => { 
      if (e.target === modal) modal.classList.remove("open"); 
    });
  }

  const restartBtn = document.getElementById("restart-btn");
  if (restartBtn) {
    restartBtn.addEventListener("click", (e) => {
      e.currentTarget.blur(); 
      initGame();
      showToast("New Word Generated!");
    });
  }
  
  const backBtn = document.getElementById("back-btn");
  if (backBtn) {
    backBtn.addEventListener("click", (e) => {
      e.currentTarget.blur();
      gameScreen.classList.add("hidden");
      startScreen.classList.remove("hidden");
    });
  }
});