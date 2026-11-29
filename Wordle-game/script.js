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
      { word: "TABLE", hint: "A piece of furniture with a flat top and one or more legs, providing a level surface on which to place things." },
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
      { word: "SWEET", hint: "Having the pleasant taste characteristic of sugar or honey; not salt, sour, or bitter." },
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
      { word: "EVERYTHING", hint: "All things; all the things of a group or section." }
    ]
  };

  const WORD_DEFINITIONS = {
    SOUND: "Vibrations traveling through the air or another medium that can be heard when they reach a person's or animal's ear.",
    PILLS: "Small solid rounded masses of medicine intended to be swallowed whole.",
    APPLE: "The round fruit of a tree of the rose family, which typically has thin red or green skin and crisp flesh.",
    BEACH: "A pebbly or sandy shore, especially by the ocean between high and low water marks.",
    BRAIN: "An organ of soft nervous tissue contained in the skull of vertebrates, functioning as the coordinating center of sensation and intellectual activity.",
    BREAD: "Food made of flour, water, and yeast or another leavening agent, mixed together and baked.",
    BRUSH: "An implement with a handle, consisting of bristles, hair, or wire set into a block, used for cleaning, polishing, or painting.",
    CHAIR: "A separate seat for one person, typically having four legs and a back.",
    CHEST: "The front surface of a person's or animal's body between the neck and the abdomen.",
    CLOCK: "A mechanical or electrical device for measuring and showing time.",
    CLOUD: "A visible mass of condensed water vapor floating in the atmosphere, typically high above the ground.",
    DANCE: "Move rhythmically to music, typically following a set sequence of steps.",
    DREAM: "A series of thoughts, images, and sensations occurring in a person's mind during sleep.",
    DRIVE: "Operate and control the direction and speed of a motor vehicle.",
    EARTH: "The planet on which we live; the world.",
    FLAME: "A hot glowing body of ignited gas that is generated by something on fire.",
    FRUIT: "The sweet and fleshy product of a tree or other plant that contains seed and can be eaten as food.",
    GLASS: "A hard, brittle substance, typically transparent or translucent, made by fusing sand with soda, lime, and other ingredients.",
    GREEN: "Of the color between blue and yellow in the spectrum; colored like glowing grass or emeralds.",
    HEART: "A hollow muscular organ that pumps the blood through the circulatory system by rhythmic contraction and dilation.",
    HOUSE: "A building for human habitation, especially one that is lived in by a family or small group of people.",
    JUICE: "The liquid obtained from or contained in fruit or vegetables.",
    LIGHT: "The natural agent that stimulates sight and makes things visible.",
    MONEY: "A current medium of exchange in the form of coins and banknotes; coins and banknotes collectively.",
    MUSIC: "Vocal or instrumental sounds (or both) combined in such a way as to produce beauty of form, harmony, and expression of emotion.",
    PARTY: "A social gathering of invited guests, typically involving eating, drinking, and entertainment.",
    PLANT: "A living organism of the kind exemplified by trees, shrubs, herbs, grasses, ferns, and mosses.",
    RADIO: "The transmission and reception of electromagnetic waves of radio frequency, especially those carrying sound signals.",
    RIVER: "A large natural stream of water flowing in a channel to the sea, a lake, or another such stream.",
    SMILE: "A pleased, kind, or amused facial expression, typically with the corners of the mouth turned up and the front teeth exposed.",
    SPACE: "A continuous area or expanse which is free, available, or unoccupied.",
    STONE: "Hard solid non-metallic mineral matter of which rock is made, especially as a building material.",
    TABLE: "A piece of furniture with a flat top and one or more legs, providing a level surface on which to place things.",
    TRAIN: "A series of connected railway carriages or wagons moved by a locomotive.",
    WATER: "A stretch or area of water, such as a river, lake, or sea.",
    WORLD: "The earth, together with all of its countries, inhabitants, and natural features.",
    YOUTH: "The period between childhood and adult age.",
    SMART: "Having or showing a quick-witted intelligence.",
    AUDIO: "Sound, especially when recorded, transmitted, or reproduced.",
    TIGER: "A large solitary cat with a yellow-brown coat striped with black, native to the forests of Asia.",
    CANDY: "A sweet food made with sugar or chocolate, typically eaten as a snack.",
    SHARK: "A long-bodied marine fish with a cartilaginous skeleton, a prominent dorsal fin, and toothlike scales.",
    POWER: "The ability to do something or act in a particular way, especially as a faculty or quality.",
    LEMON: "A pale yellow oval citrus fruit with thick skin and fragrant, acidic juice.",
    MOUSE: "A small rodent that typically has a pointed snout, relatively large ears and eyes, and a long tail.",
    HAPPY: "Feeling or showing pleasure or contentment.",
    SWEET: "Having the pleasant taste characteristic of sugar or honey; not salt, sour, or bitter.",
    MANGO: "A fleshy, oval tropical fruit with yellowish-red skin and a hard stone inside.",
    BERRY: "A small roundish juicy fruit without a stone.",
    MELON: "The large round fruit of a plant of the gourd family, with sweet juicy flesh and many seeds.",
    HORSE: "A large plant-eating domesticated mammal with solid hooves and a flowing mane and tail.",
    SNAKE: "A long limbless reptile which has a short tail and a broad body and moves with a sliding motion.",
    RABBIT: "A burrowing gregarious plant-eating mammal with long ears, long hind legs, and a short tail.",
    MATCH: "A slender piece of wood or cardboard tipped with a flammable chemical mixture that ignites when rubbed against a rough surface.",
    SCORE: "The number of points, goals, runs, etc. achieved in a game or by a team or individual.",
    LEVEL: "A position on a real or imaginary scale of amount, quantity, extent, or quality.",
    SPEED: "The rate at which someone or something is able to move or operate.",
    TRAIL: "A mark or a series of signs or objects left behind by the passage of someone or something.",
    BOUND: "Walk or run with leaping strides.",
    ROUND: "Shaped like a circle or cylinder; curved.",
    POUND: "A unit of weight equal to 16 ounces avoirdupois (0.4535 kg).",
    FOUND: "Having been discovered by chance or unexpectedly.",
    SHARP: "Having an edge or point that is able to cut or pierce something easily.",
    GREAT: "Of an extent, amount, or intensity considerably above the normal or average.",
    GRAND: "Magnificent and imposing in appearance, size, or style.",
    SHIRT: "A garment for the upper body made of cotton or a similar fabric, with a collar and sleeves, and with buttons down the front.",
    TOWEL: "A piece of thick absorbent cloth or paper used for drying or wiping something, especially the body.",
    PLATE: "A flat dish, typically circular and made of china, glass, or earthenware, from which food, especially a main course, is eaten.",
    KNIFE: "An instrument composed of a blade fixed into a handle, used for cutting or as a weapon.",
    BLANK: "Bare, empty, or showing no expression.",
    OCEAN: "A very large expanse of sea, in particular each of the main areas into which the sea is divided geographically.",
    PLAIN: "Not decorated or elaborate; simple or ordinary in character.",
    FIELD: "An area of open land, especially one planted with crops or pasture, typically bounded by hedges or fences.",
    GRASS: "Vegetation consisting of typically short plants with long, narrow leaves, growing wild or cultivated on lawns and pastureland.",
    ROOTS: "The part of a plant that attaches it to the ground or to a support, typically underground, conveying water and nourishment.",
    STEAK: "A high-quality beef slice taken from the hindquarters and typically cooked by grilling or frying.",
    ROAST: "Cook food by prolonged exposure to heat in an oven or over a fire.",
    TASTE: "The sensation of flavor perceived in the mouth and throat on contact with a substance.",
    SMELL: "The faculty or power of perceiving odors or scents through organs in the nose.",
    TOUCH: "Come into or be in contact with physically.",
    VOICE: "The sound produced in a person's larynx and uttered through the mouth, as speech or song.",
    SPEAK: "Say something in order to convey information, an opinion, or a feeling.",
    SHOUT: "Utter a loud call or cry, typically as an expression of a strong emotion or to be heard at a distance.",
    WRITE: "Mark letters or words on a surface, typically paper, with a pen, pencil, or similar implement.",
    PAPER: "Material manufactured in thin sheets from the pulp of wood or other fibrous substances, used for writing, drawing, or printing.",
    PAINT: "A colored substance which is spread over a surface to dry, leaving a thin decorative or protective coating.",
    COLOR: "The property possessed by an object of producing different sensations on the eye as a result of the way it reflects or emits light.",
    SHADE: "Comparative darkness and coolness caused by shelter from direct sunlight.",
    BLACK: "Of the very darkest color, owing to the absence of or complete absorption of light; the opposite of white.",
    WHITE: "Of the color of milk or fresh snow, due to the reflection of most wavelengths of visible light; the opposite of black.",
    BROWN: "Of a color produced by mixing red, yellow, and black, as of dark wood or rich soil.",
    CHAMP: "A person or thing that has defeated or surpassed all rivals in a competition.",
    PRIDE: "A feeling of deep pleasure or satisfaction derived from one's own achievements.",
    TRACK: "A rough path or minor road, typically one beaten by use rather than constructed.",
    BLADE: "The flat cutting edge of a knife, saw, or other tool or weapon.",
    GHOST: "An apparition of a dead person which is believed to appear or become manifest to the living.",
    MAGIC: "The power of apparently influencing the course of events by using mysterious or supernatural forces.",
    GIANT: "An imaginary or mythical being of human form but superhuman size and strength.",
    TOWER: "A tall, narrow building or part of a building, especially of a castle or church.",
    SCALE: "Each of the small, thin plates forming an outer protective covering on the skin of fish and reptiles.",
    CHASE: "Pursue in order to catch or catch up with.",
    BRICK: "A small rectangular block typically made of fired or sun-dried clay, used in building.",
    FENCE: "A barrier, railing, or other upright structure enclosing an area of ground.",
    PLAZA: "A public square, marketplace, or similar open space in a built-up area.",
    CABIN: "A small wooden shelter or house in a wild or remote area.",
    MOTOR: "A machine, especially one powered by electricity or internal combustion, that supplies motive power for a vehicle or device.",
    CLONE: "An organism or cell, or group of organisms or cells, produced asexually from one ancestor or stock, to which they are genetically identical.",
    HELLO: "Used as a greeting or to begin a phone conversation.",
    JOKER: "A person who enjoys telling or playing jokes; a comedian.",
    NOICE: "An informal slang variant of 'nice', used to express enthusiasm, agreement, or hearty approval.",
    ANGEL: "A spiritual being believed to act as an attendant, agent, or messenger of God.",
    BEAST: "An animal, especially a large or dangerous four-footed mammal.",
    BLAST: "A destructive wave of highly compressed air spreading outward from an explosion.",
    BRAVE: "Ready to face and endure danger or pain; showing courage.",
    CROWN: "A traditional ornamental headdress worn by a monarch as a symbol of authority.",
    HONEY: "A sweet, sticky yellowish-brown fluid made by bees from nectar collected from flowers.",
    NIGHT: "The period of darkness in each 24 hours from sunset to sunrise.",
    PILOT: "A person who operates the flying controls of an aircraft.",
    QUEEN: "The female ruler of an independent state, especially one who inherits the position by right of birth.",
    ROBOT: "A machine resembling a human being and able to replicate certain human movements and functions automatically.",
    STORM: "A violent disturbance of the atmosphere with strong winds and usually rain, thunder, lightning, or snow.",
    ALARM: "An anxious awareness of danger, or a warning device.",
    ARROW: "A weapon consisting of a shaft with a pointed tip, shot from a bow.",
    BLOOM: "A flower, especially one cultivated for its ornamental value.",
    CHIEF: "A leader or ruler of a group, organization, or tribe.",
    FROST: "A deposit of small white ice crystals formed on ground or other surfaces when the temperature falls below freezing.",
    ROYAL: "Having the status of a king or queen or a member of their family.",
    ACTION: "The fact or process of doing something, typically to achieve an aim.",
    BEAUTY: "A combination of qualities, such as shape, color, or form, that pleases the aesthetic senses.",
    CASTLE: "A large building, typically with high, thick walls and towers, built in the past to protect against attacks.",
    DOCTOR: "A qualified practitioner of medicine; a physician.",
    ENERGY: "The strength and vitality required for sustained physical or mental activity.",
    FAMILY: "A group consisting of parents and children living together in a household.",
    GARDEN: "A piece of ground adjoining a house, used for growing flowers, fruit, or vegetables.",
    HEALTH: "The state of being free from illness or injury.",
    ISLAND: "A piece of land surrounded entirely by water.",
    JUNGLE: "An area of land overgrown with dense forest and tangled vegetation, typically in the tropics.",
    KNIGHT: "A man served as a mounted soldier in armor in the Middle Ages.",
    LEMONS: "Yellow oval citrus fruits with thick skins and fragrant, acidic juice.",
    MARKET: "A regular gathering of people for the purchase and sale of provisions, livestock, and other commodities.",
    NATURE: "The physical world collectively including plants, animals, the landscape, and other features of the earth.",
    ORANGE: "A round juicy citrus fruit with a tough bright reddish-yellow rind.",
    PLANET: "A celestial body moving in an elliptical orbit around a star.",
    RECORD: "A thing constituting a piece of evidence about the past, or a sound recording.",
    SILVER: "A precious shiny greyish-white metallic element.",
    SPRING: "The season after winter and before summer, in which vegetation begins to appear.",
    SUMMER: "The warmest season of the year, in the northern hemisphere from June to August.",
    TRAVEL: "Make a journey, typically of some length or distance.",
    WINTER: "The coldest season of the year, in the northern hemisphere from December to February.",
    YELLOW: "Of the color between green and orange in the spectrum, colored like ripe lemons or egg yolks.",
    ZOMBIE: "A dead body that has been brought back to life by a supernatural force.",
    BACKGROUND: "The area or scenery behind the main object of contemplation.",
    BASKETBALL: "A game played between two teams of five players in which goals are scored by throwing a ball through a netted hoop.",
    DICTIONARY: "A book or electronic resource that lists the words of a language and gives their meaning.",
    EVERYTHING: "All things; all the things of a group or section under consideration."
  };

  let wordLength = 5;
  let maxTries = 6;
  let targetWordObj = null;
  let targetWord = "";
  let currentTry = 0;
  let currentTile = 0;
  let isGameOver = false;
  let isCheckingGuess = false;

  const startScreen = document.getElementById("start-screen");
  const gameScreen = document.getElementById("game-screen");
  const grid = document.getElementById("grid");
  const keyboard = document.getElementById("keyboard");
  const toast = document.getElementById("toast");

  const modal = document.getElementById("modal");
  const helpBtn = document.getElementById("help-btn");
  const closeModal = document.getElementById("close-modal");

  const hintModal = document.getElementById("hint-modal");
  const hintBtn = document.getElementById("hint-btn");
  const closeHintModal = document.getElementById("close-hint-modal");
  const hintContent = document.getElementById("hint-content");

  const wordRevealModal = document.getElementById("word-reveal-modal");
  const closeWordReveal = document.getElementById("close-word-reveal");
  const revealWordText = document.getElementById("reveal-word-text");
  const revealDefinitionText = document.getElementById("reveal-definition-text");
  const revealTitle = document.getElementById("reveal-title");
  const revealIcon = document.getElementById("reveal-icon");
  const modalPlayAgainBtn = document.getElementById("modal-play-again-btn");

  const backBtn = document.getElementById("back-btn");
  const restartBtn = document.getElementById("restart-btn");

  document.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (btn) btn.blur();
  });

  document.querySelectorAll(".mode-btn").forEach(button => {
    button.addEventListener("click", () => {
      wordLength = parseInt(button.dataset.length);
      startGame();
    });
  });

  function getPlayedWordsKey(length) {
    return `wordle_played_words_${length}`;
  }

  function startGame() {
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    const wordsList = WORDS_DATABASE[wordLength];
    let playedWords = JSON.parse(localStorage.getItem(getPlayedWordsKey(wordLength)) || "[]");

    let availableWords = wordsList.filter(item => !playedWords.includes(item.word.toUpperCase()));

    if (availableWords.length === 0) {
      playedWords = [];
      localStorage.setItem(getPlayedWordsKey(wordLength), JSON.stringify(playedWords));
      availableWords = wordsList;
    }

    targetWordObj = availableWords[Math.floor(Math.random() * availableWords.length)];
    targetWord = targetWordObj.word.toUpperCase().replace(/[^A-Z]/g, "");

    playedWords.push(targetWord);
    localStorage.setItem(getPlayedWordsKey(wordLength), JSON.stringify(playedWords));

    currentTry = 0;
    currentTile = 0;
    isGameOver = false;
    isCheckingGuess = false;

    if (wordRevealModal) wordRevealModal.classList.remove("open");

    setupGrid();
    setupKeyboard();
  }

  function setupGrid() {
    grid.innerHTML = "";
    grid.style.gridTemplateColumns = `repeat(${wordLength}, minmax(0, 1fr))`;
    grid.style.gridTemplateRows = `repeat(${maxTries}, minmax(0, 1fr))`;

    for (let i = 0; i < maxTries * wordLength; i++) {
      const tile = document.createElement("div");
      tile.classList.add("tile");
      tile.setAttribute("id", `tile-${i}`);
      grid.appendChild(tile);
    }
  }

  function setupKeyboard() {
    keyboard.innerHTML = "";
    const rows = [
      ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"],
      ["A", "S", "D", "F", "G", "H", "J", "K", "L"],
      ["ENTER", "Z", "X", "C", "V", "B", "N", "M", "DELETE"]
    ];

    rows.forEach(rowKeys => {
      const rowDiv = document.createElement("div");
      rowDiv.className = "flex justify-center gap-1 w-full";

      rowKeys.forEach(key => {
        const keyBtn = document.createElement("button");
        keyBtn.type = "button";
        keyBtn.textContent = key === "DELETE" ? "DEL" : key;
        keyBtn.className = `key ${key.length > 1 ? "wide" : ""}`;
        keyBtn.setAttribute("data-key", key);
        keyBtn.addEventListener("click", () => {
          keyBtn.blur();
          handleKeyPress(key);
        });
        rowDiv.appendChild(keyBtn);
      });

      keyboard.appendChild(rowDiv);
    });
  }

  function compactCurrentRow() {
    const rowStart = currentTry * wordLength;
    const letters = [];

    for (let i = 0; i < wordLength; i++) {
      const tile = document.getElementById(`tile-${rowStart + i}`);
      const val = tile ? tile.textContent.trim().toUpperCase() : "";
      if (/^[A-Z]$/.test(val)) {
        letters.push(val);
      }
    }

    for (let i = 0; i < wordLength; i++) {
      const tile = document.getElementById(`tile-${rowStart + i}`);
      if (tile) {
        if (letters[i]) {
          tile.textContent = letters[i];
          tile.setAttribute("data-state", "filled");
        } else {
          tile.textContent = "";
          tile.removeAttribute("data-state");
        }
      }
    }

    currentTile = letters.length;
    return letters.length;
  }

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space" || e.key === " " || e.keyCode === 32 || /\s/.test(e.key)) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    const key = e.key.toUpperCase();

    if (key === "ESCAPE") {
      if (modal) modal.classList.remove("open");
      if (hintModal) hintModal.classList.remove("open");
      if (wordRevealModal) wordRevealModal.classList.remove("open");
      return;
    }

    if (isGameOver || isCheckingGuess) return;

    if (key === "ENTER") {
      e.preventDefault();
      handleKeyPress("ENTER");
    } else if (key === "BACKSPACE" || key === "DELETE") {
      handleKeyPress("DELETE");
    } else if (/^[A-Z]$/.test(key)) {
      handleKeyPress(key);
    }
  });

  function handleKeyPress(key) {
    if (isGameOver || isCheckingGuess) return;
    if (!key || key === " " || /\s/.test(key)) return;

    const filledCount = compactCurrentRow();

    if (key === "DELETE") {
      if (filledCount > 0) {
        const lastIndex = currentTry * wordLength + (filledCount - 1);
        const tile = document.getElementById(`tile-${lastIndex}`);
        if (tile) {
          tile.textContent = "";
          tile.removeAttribute("data-state");
        }
        currentTile = filledCount - 1;
      }
    } else if (key === "ENTER") {
      if (filledCount === wordLength) {
        checkGuess();
      } else {
        showToast("Not enough letters");
        shakeRow();
      }
    } else if (/^[A-Z]$/.test(key) && filledCount < wordLength) {
      const tileIndex = currentTry * wordLength + filledCount;
      const tile = document.getElementById(`tile-${tileIndex}`);
      if (tile) {
        tile.textContent = key;
        tile.setAttribute("data-state", "filled");
        currentTile = filledCount + 1;
      }
    }
  }

  async function checkGuess() {
    if (isCheckingGuess || isGameOver) return;

    const rowStart = currentTry * wordLength;
    const rowTiles = [];

    for (let i = 0; i < wordLength; i++) {
      const tile = document.getElementById(`tile-${rowStart + i}`);
      const char = tile ? tile.textContent : "";
      rowTiles.push(char);
    }

    if (rowTiles.length !== wordLength || rowTiles.some(ch => ch === "" || /\s/.test(ch) || !/^[A-Z]$/.test(ch))) {
      showToast("No empty boxes or gaps allowed");
      shakeRow();
      return;
    }

    isCheckingGuess = true;

    const currentGuess = rowTiles.join("");

    const allSameLetter = currentGuess.split("").every(letter => letter === currentGuess[0]);
    if (allSameLetter) {
      isCheckingGuess = false;
      showToast("Repeated letters not allowed");
      shakeRow();
      return;
    }

    for (let t = 0; t < currentTry; t++) {
      let previousGuess = "";
      for (let i = 0; i < wordLength; i++) {
        const tile = document.getElementById(`tile-${t * wordLength + i}`);
        if (tile) previousGuess += tile.textContent;
      }
      if (previousGuess === currentGuess) {
        isCheckingGuess = false;
        showToast("Already guessed!");
        shakeRow();
        return;
      }
    }

    // 1. Check local database first
    let isValidWord = WORDS_DATABASE[wordLength].some(item => item.word === currentGuess);

    // 2. If not local, verify using multiple online dictionaries silently in the background
    if (!isValidWord) {
      try {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 2500);

        const datamusePromise = fetch(`https://api.datamuse.com/words?sp=${currentGuess.toLowerCase()}&max=1`, { signal: controller.signal })
          .then(async res => {
            if (!res.ok) throw new Error();
            const data = await res.json();
            return (
              data.length > 0 &&
              /^[A-Z]+$/.test(data[0].word.toUpperCase()) &&
              data[0].word.toUpperCase() === currentGuess
            );
          })
          .catch(() => false);

        const freeDictPromise = fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${currentGuess.toLowerCase()}`, { signal: controller.signal })
          .then(res => res.ok)
          .catch(() => false);

        const results = await Promise.all([datamusePromise, freeDictPromise]);
        clearTimeout(timeoutId);

        isValidWord = results[0] || results[1];
      } catch (error) {
        console.error("Dictionary API error:", error);
      }
    }

    if (!isValidWord) {
      isCheckingGuess = false;
      showToast("Not in word list");
      shakeRow();
      return;
    }

    const targetArr = targetWord.split("");
    const guessArr = currentGuess.split("");
    const tileStates = new Array(wordLength).fill("absent");

    guessArr.forEach((letter, i) => {
      if (letter === targetArr[i]) {
        tileStates[i] = "correct";
        targetArr[i] = null;
      }
    });

    guessArr.forEach((letter, i) => {
      if (tileStates[i] !== "correct") {
        const foundIndex = targetArr.indexOf(letter);
        if (foundIndex !== -1) {
          tileStates[i] = "present";
          targetArr[foundIndex] = null;
        }
      }
    });

    for (let i = 0; i < wordLength; i++) {
      const tile = document.getElementById(`tile-${rowStart + i}`);
      const letter = guessArr[i];
      const state = tileStates[i];

      if (tile) {
        setTimeout(() => {
          tile.classList.add("flip");
          tile.setAttribute("data-state", state);

          const keyBtn = document.querySelector(`.key[data-key="${letter}"]`);
          if (keyBtn) {
            const currentState = keyBtn.getAttribute("data-state");
            if (currentState !== "correct") {
              keyBtn.setAttribute("data-state", state);
            }
          }
        }, i * 250);
      }
    }

    setTimeout(() => {
      if (currentGuess === targetWord) {
        isGameOver = true;
        isCheckingGuess = false;
        showWordRevealModal(true);
      } else if (currentTry === maxTries - 1) {
        isGameOver = true;
        isCheckingGuess = false;
        showWordRevealModal(false);
      } else {
        currentTry++;
        currentTile = 0;
        isCheckingGuess = false;
      }
    }, wordLength * 250 + 100);
  }

  function showWordRevealModal(isWin = true) {
    if (revealWordText) revealWordText.textContent = targetWord;

    const definition = WORD_DEFINITIONS[targetWord] || (targetWordObj ? targetWordObj.hint : "") || "Definition unavailable.";
    if (revealDefinitionText) revealDefinitionText.textContent = definition;

    if (isWin) {
      if (revealTitle) {
        revealTitle.textContent = "Victory!";
        revealTitle.className = "text-xs font-bold uppercase tracking-widest text-emerald-400";
      }
      if (revealIcon) {
        revealIcon.textContent = "🏆";
        revealIcon.className = "w-12 h-12 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-2xl";
      }
    } else {
      if (revealTitle) {
        revealTitle.textContent = "Game Over";
        revealTitle.className = "text-xs font-bold uppercase tracking-widest text-red-400";
      }
      if (revealIcon) {
        revealIcon.textContent = "💔";
        revealIcon.className = "w-12 h-12 mx-auto rounded-full bg-red-500/10 border border-red-500/20 flex items-center justify-center text-2xl";
      }
    }

    if (wordRevealModal) wordRevealModal.classList.add("open");
  }

  function shakeRow() {
    const rowStart = currentTry * wordLength;
    for (let i = 0; i < wordLength; i++) {
      const tile = document.getElementById(`tile-${rowStart + i}`);
      if (tile) {
        tile.classList.add("shake");
        setTimeout(() => tile.classList.remove("shake"), 500);
      }
    }
  }

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 2000);
  }

  if (backBtn) {
    backBtn.addEventListener("click", () => {
      gameScreen.classList.add("hidden");
      startScreen.classList.remove("hidden");
    });
  }

  if (restartBtn) restartBtn.addEventListener("click", startGame);

  if (helpBtn) helpBtn.addEventListener("click", () => modal.classList.add("open"));
  if (closeModal) closeModal.addEventListener("click", () => modal.classList.remove("open"));

  if (hintBtn) {
    hintBtn.addEventListener("click", () => {
      if (targetWordObj && hintContent) {
        hintContent.textContent = targetWordObj.hint;
        hintModal.classList.add("open");
      }
    });
  }

  if (closeHintModal) closeHintModal.addEventListener("click", () => hintModal.classList.remove("open"));

  if (closeWordReveal) {
    closeWordReveal.addEventListener("click", () => wordRevealModal.classList.remove("open"));
  }

  if (modalPlayAgainBtn) {
    modalPlayAgainBtn.addEventListener("click", () => {
      wordRevealModal.classList.remove("open");
      startGame();
    });
  }
});