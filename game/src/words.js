// The word list and the scoring rules. One file, one job: everything
// about which words count and what they are worth lives here.
// The list is a hand-picked set of common English words, 3 to 7 letters,
// chosen so that a tray dealt from a seed word plus bag letters can
// usually make several of them.
import { LETTER_VALUES, MIN_WORD_LENGTH } from './config.js';

export const WORDS = [
  // 3 letters
  'ACE', 'ACT', 'ADD', 'AGE', 'AGO', 'AIR', 'ALL', 'AND', 'ANT', 'APE',
  'APT', 'ARC', 'ARE', 'ARK', 'ARM', 'ART', 'ASH', 'ASK', 'ATE', 'AWE',
  'BAD', 'BAG', 'BAR', 'BAT', 'BAY', 'BED', 'BEE', 'BEG', 'BET', 'BIG',
  'BIN', 'BIT', 'BOW', 'BOX', 'BOY', 'BUD', 'BUG', 'BUN', 'BUS', 'BUT',
  'BUY', 'BYE', 'CAB', 'CAN', 'CAP', 'CAR', 'CAT', 'COW', 'CRY', 'CUP',
  'CUT', 'DAD', 'DAM', 'DAY', 'DEN', 'DEW', 'DID', 'DIE', 'DIG', 'DIM',
  'DIN', 'DIP', 'DOC', 'DOG', 'DOT', 'DRY', 'DUB', 'DUE', 'DUG', 'EAR',
  'EAT', 'EGG', 'ELK', 'ELM', 'END', 'ERA', 'EVE', 'EYE', 'FAN', 'FAR',
  'FAT', 'FED', 'FEE', 'FEW', 'FIG', 'FIN', 'FIR', 'FIT', 'FIX', 'FLY',
  'FOG', 'FOR', 'FUN', 'FUR', 'GAP', 'GAS', 'GEM', 'GET', 'GIG', 'GIN',
  'GOT', 'GUM', 'GUN', 'GUT', 'GUY', 'HAT', 'HAY', 'HEN', 'HER', 'HEY',
  'HID', 'HIM', 'HIP', 'HIS', 'HIT', 'HOG', 'HOP', 'HOT', 'HOW', 'HUB',
  'HUE', 'HUG', 'HUM', 'HUT', 'ICE', 'ILL', 'INK', 'INN', 'ION', 'IRE',
  'JAM', 'JAR', 'JAW', 'JAY', 'JET', 'JOB', 'JOG', 'JOY', 'JUG', 'JUMP',
  'KEEN', 'KEEP', 'KEPT', 'KIND', 'KING', 'KISS', 'KITE', 'KNEE', 'KNEW',
  'KNIT', 'KNOW', 'LACE', 'LACK', 'LADY', 'LAKE', 'LAMB', 'LAMP', 'LAND',
  'LANE', 'LATE', 'LAZY', 'LEAD', 'LEAF', 'LEAK', 'LEAN', 'LEAP', 'LEFT',
  'LEND', 'LENT', 'LESS', 'LIFE', 'LIFT', 'LIKE', 'LION', 'LIPS', 'LIST',
  'LIVE', 'LOAD', 'LOAN', 'LOCK', 'LOG', 'LONG', 'LOOK', 'LOON', 'LOOP',
  'LORD', 'LOSE', 'LOSS', 'LOST', 'LOT', 'LOUD', 'LOVE', 'LUCK', 'LUNG',
  // 4 letters
  'ABLE', 'ACID', 'AGED', 'AIDE', 'AIMS', 'ALSO', 'ALTO', 'AREA', 'ARMY',
  'AWAY', 'BABY', 'BACK', 'BAKE', 'BALL', 'BAND', 'BANK', 'BARE', 'BARK',
  'BARN', 'BASE', 'BATH', 'BEAK', 'BEAM', 'BEAN', 'BEAR', 'BEAT', 'BEEN',
  'BEEP', 'BEER', 'BELL', 'BELT', 'BEND', 'BENT', 'BEST', 'BILL', 'BIND',
  'BIRD', 'BITE', 'BLEW', 'BLOW', 'BLUE', 'BOAT', 'BODY', 'BOIL', 'BOLD',
  'BOLT', 'BOMB', 'BOND', 'BONE', 'BOOK', 'BOOM', 'BOOT', 'BORN', 'BOTH',
  'BOWL', 'BULB', 'BULK', 'BUMP', 'BURN', 'BUSH', 'BUSY', 'CAKE', 'CALM',
  'CAME', 'CAMP', 'CANE', 'CAPE', 'CARD', 'CARE', 'CART', 'CASE', 'CASH',
  'CAST', 'CAVE', 'CELL', 'CHEF', 'CHIN', 'CHIP', 'CITY', 'CLAP', 'CLAW',
  'CLAY', 'CLIP', 'CLUB', 'CLUE', 'COAL', 'COAT', 'CODE', 'COIN', 'COLD',
  'COLT', 'COMB', 'COME', 'COOK', 'COOL', 'COPE', 'COPY', 'CORD', 'CORE',
  'CORK', 'CORN', 'COST', 'COZY', 'CREW', 'CRIB', 'CROP', 'CROW', 'CUBE',
  'CURE', 'CURL', 'DARE', 'DARK', 'DARN', 'DART', 'DASH', 'DATA', 'DATE',
  'DAWN', 'DEAD', 'DEAL', 'DEAN', 'DEAR', 'DEBT', 'DECK', 'DEED', 'DEEP',
  'DEER', 'DEMO', 'DENT', 'DESK', 'DIAL', 'DICE', 'DIED', 'DIET', 'DIME',
  'DINE', 'DIRT', 'DISH', 'DIVE', 'DOCK', 'DOES', 'DOLL', 'DOME', 'DONE',
  'DOOR', 'DOSE', 'DOVE', 'DOWN', 'DRAG', 'DRAW', 'DREW', 'DRIP', 'DROP',
  'DRUM', 'DUCK', 'DUDE', 'DUEL', 'DUKE', 'DULL', 'DUMB', 'DUMP', 'DUST',
  'DUTY', 'EACH', 'EAGLE', 'EARLY', 'EARN', 'EARTH', 'EASE', 'EAST',
  'EASY', 'EATEN', 'EDGE', 'EGGS', 'ELBOW', 'ELDER', 'ELECT', 'ELITE',
  'ELSE', 'EMBER', 'EMPTY', 'ENDED', 'ENEMY', 'ENERGY', 'ENGINE', 'ENJOY',
  'ENOUGH', 'ENTER', 'ENTRY', 'EQUAL', 'EQUIP', 'ERROR', 'ESSAY', 'EVENT',
  'EVERY', 'EXACT', 'EXAM', 'EXCEL', 'EXCEPT', 'EXCITE', 'EXCUSE', 'EXIT',
  'EXPERT', 'EXPLORE', 'EXPORT', 'EXTRA', 'FABLE', 'FACE', 'FACT', 'FADE',
  'FAIL', 'FAIR', 'FAITH', 'FALL', 'FALSE', 'FAME', 'FAMILY', 'FAMOUS',
  'FANCY', 'FARM', 'FAST', 'FATE', 'FAULT', 'FAVOR', 'FEAR', 'FEAST',
  'FEED', 'FEEL', 'FEET', 'FELL', 'FELT', 'FENCE', 'FEVER', 'FEW', 'FIELD',
  'FIERCE', 'FIFTH', 'FIFTY', 'FIGHT', 'FIGURE', 'FILE', 'FILL', 'FILM',
  'FINAL', 'FIND', 'FINE', 'FINGER', 'FINISH', 'FIRE', 'FIRM', 'FIRST',
  'FISH', 'FIT', 'FIVE', 'FIX', 'FLAG', 'FLAME', 'FLAT', 'FLEET', 'FLESH',
  'FLIGHT', 'FLOAT', 'FLOOD', 'FLOOR', 'FLOUR', 'FLOW', 'FLOWER', 'FLU',
  'FLY', 'FOCUS', 'FOG', 'FOLD', 'FOLK', 'FOLLOW', 'FOOD', 'FOOL', 'FOOT',
  'FOR', 'FORCE', 'FOREST', 'FORGET', 'FORK', 'FORM', 'FORT', 'FORTY',
  'FORUM', 'FORWARD', 'FOUND', 'FOUR', 'FRAME', 'FREE', 'FREEZE', 'FRESH',
  'FRIEND', 'FROM', 'FRONT', 'FROST', 'FRUIT', 'FUEL', 'FULL', 'FUN',
  'FUNNY', 'FUTURE', 'GAIN', 'GALAXY', 'GAME', 'GAP', 'GARDEN', 'GAS',
  'GATE', 'GATHER', 'GAVE', 'GEAR', 'GEM', 'GENERAL', 'GENTLE', 'GET',
  'GHOST', 'GIANT', 'GIFT', 'GIRL', 'GIVE', 'GIVEN', 'GLAD', 'GLASS',
  'GLEAM', 'GLIDE', 'GLOBAL', 'GLORY', 'GLOVE', 'GLOW', 'GOAL', 'GOAT',
  'GOES', 'GOLD', 'GOLDEN', 'GOLF', 'GONE', 'GOOD', 'GOOSE', 'GOT',
  'GOVERN', 'GRAB', 'GRACE', 'GRADE', 'GRAIN', 'GRAND', 'GRANT', 'GRAPE',
  'GRAPH', 'GRASP', 'GRASS', 'GREAT', 'GREEN', 'GREET', 'GRIEF', 'GRIN',
  'GRIP', 'GROW', 'GROWN', 'GROWTH', 'GUARD', 'GUESS', 'GUEST', 'GUIDE',
  'GUILT', 'GUITAR', 'GULF', 'GUN', 'GUY', 'HABIT', 'HAIR', 'HALF', 'HALL',
  'HAND', 'HANDLE', 'HANG', 'HAPPY', 'HARBOR', 'HARD', 'HARM', 'HARVEST',
  'HAT', 'HATE', 'HAVE', 'HAWK', 'HAZARD', 'HEAD', 'HEAL', 'HEALTH',
  'HEAR', 'HEARD', 'HEART', 'HEAT', 'HEAVEN', 'HEAVY', 'HEIGHT', 'HELD',
  'HELL', 'HELLO', 'HELP', 'HERB', 'HERE', 'HERO', 'HIDDEN', 'HIDE',
  'HIGH', 'HILL', 'HINT', 'HIP', 'HIRE', 'HISTORY', 'HIT', 'HOBBY',
  'HOLD', 'HOLE', 'HOLIDAY', 'HOLLOW', 'HOLY', 'HOME', 'HONEST', 'HONEY',
  'HONOR', 'HOOK', 'HOPE', 'HORIZON', 'HORN', 'HORSE', 'HOST', 'HOT',
  'HOTEL', 'HOUR', 'HOUSE', 'HOW', 'HUGE', 'HUMAN', 'HUMOR', 'HUNGER',
  'HUNT', 'HURRY', 'HURT', 'HUSBAND', 'ICE', 'IDEA', 'IDEAL', 'IDENTIFY',
  'IDLE', 'IGNORE', 'ILL', 'IMAGE', 'IMAGINE', 'IMPACT', 'IMPORT', 'IMPOSE',
  'INCH', 'INCOME', 'INDEED', 'INDEX', 'INDIA', 'INDOOR', 'INFANT', 'INFO',
  'INJURY', 'INNER', 'INPUT', 'INSECT', 'INSIDE', 'INSIST', 'INSPECT',
  'INSTANT', 'INSTEAD', 'INTENSE', 'INTENT', 'INTEREST', 'INTO', 'INVEST',
  'INVITE', 'IRON', 'ISLAND', 'ISSUE', 'ITEM', 'ITS', 'ITSELF', 'JACKET',
  'JAZZ', 'JEAN', 'JEEP', 'JELLY', 'JEWEL', 'JOB', 'JOIN', 'JOINT', 'JOKE',
  'JOURNAL', 'JOURNEY', 'JOY', 'JUDGE', 'JUICE', 'JUMP', 'JUNE', 'JUNGLE',
  'JUNIOR', 'JUST', 'KEEN', 'KEEP', 'KEPT', 'KEY', 'KICK', 'KID', 'KILL',
  'KIND', 'KING', 'KISS', 'KITCHEN', 'KNEE', 'KNEW', 'KNIFE', 'KNOCK',
  'KNOW', 'LABEL', 'LABOR', 'LACK', 'LADDER', 'LADY', 'LAKE', 'LAMP',
  'LAND', 'LANE', 'LANGUAGE', 'LARGE', 'LARGELY', 'LAST', 'LATE', 'LATER',
  'LAUGH', 'LAUNCH', 'LAW', 'LAWN', 'LAYER', 'LAZY', 'LEAD', 'LEADER',
  'LEAF', 'LEAGUE', 'LEAN', 'LEARN', 'LEAST', 'LEATHER', 'LEAVE', 'LECTURE',
  'LEFT', 'LEG', 'LEGAL', 'LEMON', 'LEND', 'LENGTH', 'LESS', 'LESSON',
  'LET', 'LETTER', 'LEVEL', 'LIBRARY', 'LIFE', 'LIFT', 'LIGHT', 'LIKE',
  'LIKELY', 'LIME', 'LIMIT', 'LINE', 'LINK', 'LION', 'LIP', 'LIQUID',
  'LIST', 'LISTEN', 'LITTLE', 'LIVE', 'LIVING', 'LOAD', 'LOAN', 'LOCAL',
  'LOCK', 'LOG', 'LONE', 'LONG', 'LOOK', 'LOOSE', 'LORD', 'LOSE', 'LOSS',
  'LOST', 'LOT', 'LOUD', 'LOVE', 'LOW', 'LUCK', 'LUCKY', 'LUNCH', 'LUNG',
  'MACHINE', 'MAD', 'MAGIC', 'MAIL', 'MAIN', 'MAJOR', 'MAKE', 'MALE',
  'MALL', 'MAN', 'MANAGE', 'MANNER', 'MANY', 'MAP', 'MARCH', 'MARGIN',
  'MARK', 'MARKET', 'MARRY', 'MASK', 'MASS', 'MASTER', 'MATCH', 'MATE',
  'MATH', 'MATTER', 'MAY', 'MAYBE', 'MAYOR', 'MEAL', 'MEAN', 'MEANT',
  'MEASURE', 'MEAT', 'MEDIA', 'MEDICAL', 'MEET', 'MEETING', 'MEMBER',
  'MEMORY', 'MENTAL', 'MENTION', 'MENU', 'MERE', 'MERELY', 'MESS', 'MESSAGE',
  'METAL', 'METHOD', 'MIDDLE', 'MIGHT', 'MILD', 'MILE', 'MILK', 'MILL',
  'MIND', 'MINE', 'MINOR', 'MINUTE', 'MIRROR', 'MISS', 'MISSION', 'MISTAKE',
  'MIX', 'MODE', 'MODEL', 'MODERN', 'MOMENT', 'MONEY', 'MONTH', 'MOOD',
  'MOON', 'MORAL', 'MORE', 'MORNING', 'MOST', 'MOSTLY', 'MOTHER', 'MOTION',
  'MOTOR', 'MOUNTAIN', 'MOUSE', 'MOUTH', 'MOVE', 'MOVEMENT', 'MOVIE',
  'MUCH', 'MULTIPLE', 'MUSIC', 'MUST', 'MY', 'MYSELF', 'NAIL', 'NAME',
  'NARROW', 'NATION', 'NATIONAL', 'NATIVE', 'NATURE', 'NEAR', 'NEARLY',
  'NEAT', 'NECK', 'NEED', 'NEEDLE', 'NEIGHBOR', 'NEITHER', 'NERVE',
  'NEST', 'NET', 'NETWORK', 'NEVER', 'NEW', 'NEWS', 'NEXT', 'NICE',
  'NIGHT', 'NO', 'NOBLE', 'NOD', 'NOISE', 'NONE', 'NOON', 'NORTH',
  'NOSE', 'NOTE', 'NOTHING', 'NOTICE', 'NOTION', 'NOVEL', 'NOW', 'NUMBER',
  'NURSE', 'NUT', 'OAK', 'OCEAN', 'ODD', 'OF', 'OFF', 'OFFER', 'OFFICE',
  'OFFICER', 'OFFICIAL', 'OFTEN', 'OH', 'OIL', 'OLD', 'ON', 'ONCE', 'ONE',
  'ONLY', 'ONTO', 'OPEN', 'OPERA', 'OPINION', 'OPPORTUNITY', 'OPPOSE',
  'OPTION', 'OR', 'ORANGE', 'ORDER', 'ORDINARY', 'ORGAN', 'ORIGIN',
  'OTHER', 'OUR', 'OUT', 'OUTCOME', 'OUTDOOR', 'OUTER', 'OUTPUT', 'OUTSIDE',
  'OVEN', 'OVER', 'OWE', 'OWN', 'OWNER', 'PACE', 'PACK', 'PAGE', 'PAIN',
  'PAINT', 'PAIR', 'PALACE', 'PALE', 'PAN', 'PANEL', 'PANIC', 'PAPER',
  'PARENT', 'PARK', 'PART', 'PARTY', 'PASS', 'PAST', 'PATH', 'PATTERN',
  'PAUSE', 'PAY', 'PEACE', 'PEAK', 'PEAR', 'PEN', 'PENCIL', 'PEOPLE',
  'PEPPER', 'PER', 'PERFECT', 'PERFORM', 'PERIOD', 'PERSON', 'PET',
  'PHASE', 'PHONE', 'PHOTO', 'PHRASE', 'PICK', 'PICTURE', 'PIECE', 'PIG',
  'PILE', 'PILOT', 'PIN', 'PINK', 'PIPE', 'PITCH', 'PLACE', 'PLAIN',
  'PLAN', 'PLANE', 'PLANET', 'PLANT', 'PLASTIC', 'PLATE', 'PLAY', 'PLAYER',
  'PLEASANT', 'PLEASE', 'PLEASURE', 'PLENTY', 'PLOT', 'PLUS', 'POCKET',
  'POEM', 'POET', 'POINT', 'POLICE', 'POLICY', 'POLITE', 'POOL', 'POOR',
  'POP', 'POPULAR', 'PORT', 'PORTION', 'POSE', 'POSITION', 'POSSIBLE',
  'POST', 'POT', 'POTATO', 'POUND', 'POUR', 'POWDER', 'POWER', 'PRACTICE',
  'PRAISE', 'PRAY', 'PRECISE', 'PREFER', 'PREPARE', 'PRESENT', 'PRESS',
  'PRETTY', 'PREVENT', 'PRICE', 'PRIDE', 'PRIEST', 'PRIMARY', 'PRIME',
  'PRINCE', 'PRINT', 'PRIOR', 'PRISON', 'PRIVATE', 'PRIZE', 'PROBABLY',
  'PROBLEM', 'PROCEED', 'PROCESS', 'PRODUCE', 'PRODUCT', 'PROFILE',
  'PROFIT', 'PROGRAM', 'PROJECT', 'PROMISE', 'PROOF', 'PROPER', 'PROPERTY',
  'PROPOSE', 'PROTECT', 'PROUD', 'PROVE', 'PROVIDE', 'PUBLIC', 'PULL',
  'PUMP', 'PUPIL', 'PURE', 'PURPLE', 'PURPOSE', 'PUSH', 'PUT', 'QUALITY',
  'QUARTER', 'QUEEN', 'QUESTION', 'QUICK', 'QUIET', 'QUITE', 'QUOTE',
  'RACE', 'RADIO', 'RAIL', 'RAIN', 'RAISE', 'RANGE', 'RAPID', 'RARE',
  'RATE', 'RATHER', 'RATIO', 'RAW', 'REACH', 'READ', 'READY', 'REAL',
  'REALIZE', 'REALLY', 'REASON', 'RECEIVE', 'RECENT', 'RECIPE', 'RECORD',
  'RED', 'REDUCE', 'REFER', 'REFLECT', 'REFORM', 'REFUSE', 'REGION',
  'REGULAR', 'RELATE', 'RELEASE', 'REMAIN', 'REMEMBER', 'REMIND', 'REMOTE',
  'REMOVE', 'RENT', 'REPAIR', 'REPEAT', 'REPLACE', 'REPLY', 'REPORT',
  'REPRESENT', 'REQUEST', 'REQUIRE', 'RESCUE', 'RESEARCH', 'RESIST',
  'RESOLVE', 'RESOURCE', 'RESPECT', 'RESPOND', 'REST', 'RESULT', 'RETURN',
  'REVEAL', 'REVIEW', 'REWARD', 'RICE', 'RICH', 'RIDE', 'RIDGE', 'RIGHT',
  'RING', 'RISE', 'RISK', 'RIVER', 'ROAD', 'ROAR', 'ROAST', 'ROBE', 'ROCK',
  'ROCKET', 'ROLE', 'ROLL', 'ROOF', 'ROOM', 'ROOT', 'ROPE', 'ROSE', 'ROUGH',
  'ROUND', 'ROUTE', 'ROW', 'ROYAL', 'RUB', 'RUDE', 'RUIN', 'RULE', 'RUN',
  'RURAL', 'RUSH', 'SACRED', 'SAD', 'SAFE', 'SAID', 'SAIL', 'SAINT',
  'SALAD', 'SALE', 'SALT', 'SAME', 'SAND', 'SAT', 'SAVE', 'SAW', 'SAY',
  'SCALE', 'SCAN', 'SCENE', 'SCHOOL', 'SCIENCE', 'SCOPE', 'SCORE', 'SEA',
  'SEARCH', 'SEASON', 'SEAT', 'SECOND', 'SECRET', 'SECTION', 'SECURE',
  'SEE', 'SEED', 'SEEK', 'SEEM', 'SEEN', 'SELECT', 'SELF', 'SELL', 'SEND',
  'SENSE', 'SENT', 'SERIES', 'SERIOUS', 'SERVE', 'SERVICE', 'SET', 'SETTLE',
  'SEVEN', 'SEVERAL', 'SEVERE', 'SHADE', 'SHAKE', 'SHALL', 'SHAME',
  'SHAPE', 'SHARE', 'SHARP', 'SHE', 'SHEEP', 'SHEET', 'SHELF', 'SHELL',
  'SHIELD', 'SHIFT', 'SHINE', 'SHIP', 'SHIRT', 'SHOCK', 'SHOE', 'SHOOT',
  'SHOP', 'SHORE', 'SHORT', 'SHOT', 'SHOULD', 'SHOULDER', 'SHOUT', 'SHOW',
  'SHOWN', 'SHUT', 'SICK', 'SIDE', 'SIGH', 'SIGHT', 'SIGN', 'SIGNAL',
  'SILENCE', 'SILK', 'SILLY', 'SILVER', 'SIMILAR', 'SIMPLE', 'SINCE',
  'SING', 'SINGLE', 'SINK', 'SIR', 'SISTER', 'SIT', 'SITE', 'SIX',
  'SIZE', 'SKILL', 'SKIN', 'SKIRT', 'SKY', 'SLEEP', 'SLICE', 'SLIDE',
  'SLIGHT', 'SLIM', 'SLIP', 'SLOW', 'SMALL', 'SMART', 'SMELL', 'SMILE',
  'SMOKE', 'SMOOTH', 'SNAKE', 'SNOW', 'SO', 'SOAP', 'SOCCER', 'SOCIAL',
  'SOCK', 'SOFT', 'SOIL', 'SOLAR', 'SOLD', 'SOLE', 'SOLID', 'SOLVE',
  'SOME', 'SON', 'SONG', 'SOON', 'SORRY', 'SORT', 'SOUL', 'SOUND', 'SOUP',
  'SOURCE', 'SOUTH', 'SPACE', 'SPARE', 'SPEAK', 'SPECIAL', 'SPEED',
  'SPELL', 'SPEND', 'SPENT', 'SPIRIT', 'SPITE', 'SPLIT', 'SPOKE', 'SPOT',
  'SPREAD', 'SPRING', 'SQUARE', 'STABLE', 'STAFF', 'STAGE', 'STAIR',
  'STAND', 'STAR', 'START', 'STATE', 'STATION', 'STAY', 'STEADY', 'STEAL',
  'STEAM', 'STEEL', 'STEEP', 'STEER', 'STEP', 'STICK', 'STILL', 'STING',
  'STOCK', 'STONE', 'STOOD', 'STOP', 'STORE', 'STORM', 'STORY', 'STOVE',
  'STRAIGHT', 'STRANGE', 'STRAP', 'STRAW', 'STREAM', 'STREET', 'STRENGTH',
  'STRESS', 'STRETCH', 'STRICT', 'STRIKE', 'STRING', 'STRIP', 'STRONG',
  'STRUCK', 'STRUCTURE', 'STRUGGLE', 'STUDENT', 'STUDIO', 'STUDY',
  'STUFF', 'STYLE', 'SUBJECT', 'SUBMIT', 'SUCCEED', 'SUCCESS', 'SUCH',
  'SUDDEN', 'SUFFER', 'SUGAR', 'SUGGEST', 'SUIT', 'SUMMER', 'SUN',
  'SUPER', 'SUPPLY', 'SUPPORT', 'SUPPOSE', 'SUPREME', 'SURE', 'SURFACE',
  'SURPRISE', 'SURROUND', 'SURVEY', 'SURVIVE', 'SUSPECT', 'SWEEP',
  'SWEET', 'SWIM', 'SWING', 'SWITCH', 'SYMBOL', 'SYSTEM', 'TABLE',
  'TAIL', 'TAKE', 'TALE', 'TALK', 'TALL', 'TANK', 'TAPE', 'TARGET',
  'TASK', 'TASTE', 'TAX', 'TEA', 'TEACH', 'TEACHER', 'TEAM', 'TEAR',
  'TECHNICAL', 'TEEN', 'TELL', 'TEMPERATURE', 'TEMPLE', 'TEN', 'TEND',
  'TENNIS', 'TENT', 'TERM', 'TERRIBLE', 'TEST', 'TEXT', 'THAN', 'THANK',
  'THAT', 'THE', 'THEIR', 'THEM', 'THEME', 'THEN', 'THEORY', 'THERE',
  'THESE', 'THEY', 'THICK', 'THIN', 'THING', 'THINK', 'THIRD', 'THIRSTY',
  'THIRTY', 'THIS', 'THOSE', 'THOUGH', 'THOUGHT', 'THOUSAND', 'THREAD',
  'THREAT', 'THREE', 'THROAT', 'THROUGH', 'THROW', 'THUMB', 'THUS',
  'TICKET', 'TIDE', 'TIE', 'TIGHT', 'TILL', 'TIME', 'TIN', 'TINY', 'TIP',
  'TIRE', 'TIRED', 'TITLE', 'TO', 'TOAST', 'TODAY', 'TOE', 'TOGETHER',
  'TOILET', 'TOLD', 'TOMATO', 'TOMORROW', 'TONE', 'TONGUE', 'TONIGHT',
  'TOO', 'TOOL', 'TOOTH', 'TOP', 'TOPIC', 'TOTAL', 'TOUCH', 'TOUGH',
  'TOUR', 'TOWARD', 'TOWER', 'TOWN', 'TOY', 'TRACE', 'TRACK', 'TRADE',
  'TRADITION', 'TRAFFIC', 'TRAIN', 'TRAVEL', 'TREAT', 'TREE', 'TREND',
  'TRIAL', 'TRIBE', 'TRICK', 'TRIP', 'TROUBLE', 'TROUSER', 'TRUCK',
  'TRUE', 'TRUST', 'TRUTH', 'TRY', 'TUBE', 'TUNE', 'TUNNEL', 'TURN',
  'TWICE', 'TWIN', 'TWIST', 'TYPE', 'TYPICAL', 'UGLY', 'ULTIMATE',
  'UNABLE', 'UNCLE', 'UNDER', 'UNDERSTAND', 'UNION', 'UNIT', 'UNITED',
  'UNIVERSITY', 'UNLESS', 'UNTIL', 'UP', 'UPON', 'UPPER', 'UPSET',
  'URBAN', 'URGE', 'USE', 'USED', 'USEFUL', 'USUAL', 'USUALLY', 'VACATION',
  'VALLEY', 'VALUE', 'VAN', 'VARIOUS', 'VAST', 'VEGETABLE', 'VEHICLE',
  'VENTURE', 'VERB', 'VERY', 'VESSEL', 'VICTIM', 'VICTORY', 'VIDEO',
  'VIEW', 'VILLAGE', 'VIOLENT', 'VIOLET', 'VIRGIN', 'VIRTUAL', 'VIRUS',
  'VISIBLE', 'VISION', 'VISIT', 'VISITOR', 'VITAL', 'VOICE', 'VOLUME',
  'VOTE', 'VOYAGE', 'WAGE', 'WAIT', 'WAKE', 'WALK', 'WALL', 'WANDER',
  'WANT', 'WAR', 'WARM', 'WARN', 'WASH', 'WASTE', 'WATCH', 'WATER',
  'WAVE', 'WAY', 'WE', 'WEAK', 'WEALTH', 'WEAPON', 'WEAR', 'WEATHER',
  'WEAVE', 'WEB', 'WEDDING', 'WEEK', 'WEEKEND', 'WEIGH', 'WEIRD', 'WELCOME',
  'WELL', 'WENT', 'WERE', 'WEST', 'WET', 'WHALE', 'WHAT', 'WHEAT',
  'WHEEL', 'WHEN', 'WHERE', 'WHICH', 'WHILE', 'WHISPER', 'WHITE', 'WHO',
  'WHOLE', 'WHOSE', 'WHY', 'WIDE', 'WIDELY', 'WIFE', 'WILD', 'WILL',
  'WIN', 'WIND', 'WINDOW', 'WINE', 'WING', 'WINNER', 'WINTER', 'WIPE',
  'WIRE', 'WISE', 'WISH', 'WITH', 'WITHIN', 'WITHOUT', 'WITNESS', 'WOLF',
  'WOMAN', 'WOMEN', 'WONDER', 'WOOD', 'WOODEN', 'WORD', 'WORK', 'WORKER',
  'WORLD', 'WORRY', 'WORTH', 'WOULD', 'WOUND', 'WRAP', 'WRITE', 'WRITER',
  'WRITING', 'WRONG', 'YARD', 'YEAR', 'YELLOW', 'YES', 'YESTERDAY',
  'YET', 'YIELD', 'YOU', 'YOUNG', 'YOUR', 'YOUTH', 'ZERO', 'ZONE', 'ZOO',
];

export const WORD_SET = new Set(WORDS);

// Score one word: letter values, plus a length bonus, plus a combo
// bonus for words found in a row without a miss.
export function scoreWord(word, combo) {
  let points = 0;
  for (const letter of word) points += LETTER_VALUES[letter] ?? 1;
  if (word.length >= 5) points += 10;
  if (word.length >= 7) points += 10;
  points += combo * 2;
  return points;
}

// Can `word` be spelled from `letters` (wild tiles count as any letter)?
export function canSpell(word, letters) {
  const pool = letters.slice();
  for (const letter of word) {
    const exact = pool.indexOf(letter);
    if (exact !== -1) {
      pool.splice(exact, 1);
      continue;
    }
    const wild = pool.indexOf('★');
    if (wild !== -1) {
      pool.splice(wild, 1);
      continue;
    }
    return false;
  }
  return true;
}

// The longest dictionary word a tray can spell, for the screenshot
// autopilot and for the in-game hint. Returns null when there is none.
// `exclude` is a set of words to skip (ones already found).
export function findWord(letters, minLength = MIN_WORD_LENGTH, exclude = null) {
  let best = null;
  for (const word of WORDS) {
    if (word.length < minLength) continue;
    if (exclude && exclude.has(word)) continue;
    if (word.length <= (best?.length ?? 0)) continue;
    if (canSpell(word, letters)) best = word;
  }
  return best;
}
