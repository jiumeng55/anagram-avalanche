// The game state and its rules. One file, one job: everything about
// what a round is — the tray, the timer, the score, the wild and frozen
// tiles — lives here, with no DOM in it at all.
import {
  FROZEN_UNLOCK_LENGTH,
  LETTER_BAG,
  MIN_WORD_LENGTH,
  ROUND_SECONDS,
  TRAY_SIZE,
  WILD_EVERY_SECONDS,
} from './config.js';
import { WORD_SET, WORDS, canSpell, findWord, scoreWord } from './words.js';
import { pick, shuffle } from './random.js';

let nextTileId = 1;

function makeTile(letter, extra = {}) {
  return {
    id: nextTileId,
    letter,
    wild: false,
    frozen: false,
    assigned: null,
    used: false,
    ...extra,
  };
}

// Deal a fresh tray: the letters of one seed word (5-7 letters) plus bag
// letters to fill the tray, shuffled. Every tray hides at least one word.
function dealTray(random) {
  const seeds = WORDS.filter((word) => word.length >= 5 && word.length <= 7);
  const seedWord = pick(random, seeds);
  const letters = seedWord.split('');
  while (letters.length < TRAY_SIZE) {
    letters.push(LETTER_BAG[Math.floor(random() * LETTER_BAG.length)]);
  }
  const tray = shuffle(random, letters).map((letter) => makeTile(letter));
  // One tile starts frozen: it thaws after the first 5+ letter word.
  tray[Math.floor(random() * tray.length)].frozen = true;
  return tray;
}

// Draw one replacement letter from the bag.
function drawLetter(random) {
  return LETTER_BAG[Math.floor(random() * LETTER_BAG.length)];
}

export function createGame(random) {
  const game = {
    random,
    tray: [],
    selected: [],
    pendingWild: null,
    score: 0,
    combo: 0,
    bestWord: null,
    bestPoints: 0,
    foundWords: [],
    attempts: 0,
    hits: 0,
    timeLeft: ROUND_SECONDS,
    elapsed: 0,
    wildIn: WILD_EVERY_SECONDS,
    over: false,
    feedback: { text: 'Click tiles or type letters to spell a word.', kind: 'info' },
  };

  function reset() {
    nextTileId = 1;
    game.tray = dealTray(random);
    game.selected = [];
    game.pendingWild = null;
    game.score = 0;
    game.combo = 0;
    game.bestWord = null;
    game.bestPoints = 0;
    game.foundWords = [];
    game.attempts = 0;
    game.hits = 0;
    game.timeLeft = ROUND_SECONDS;
    game.elapsed = 0;
    game.wildIn = WILD_EVERY_SECONDS;
    game.over = false;
    game.feedback = { text: 'Click tiles or type letters to spell a word.', kind: 'info' };
  }

  // The letter a tile stands for right now (a wild tile stands for the
  // letter the player assigned it, or ★ while unassigned).
  function tileLetter(tile) {
    if (tile.wild) return tile.assigned ?? '★';
    return tile.letter;
  }

  // The word the player has built so far, in selection order.
  function currentWord() {
    return game.selected.map((tile) => tileLetter(tile)).join('');
  }

  function selectTile(tile) {
    if (game.over || tile.used || tile.frozen) return false;
    if (game.selected.includes(tile)) return false;
    if (game.pendingWild && game.pendingWild !== tile) game.pendingWild = null;
    game.selected.push(tile);
    if (tile.wild) game.pendingWild = tile;
    return true;
  }

  function deselectTile(tile) {
    const index = game.selected.indexOf(tile);
    if (index === -1) return false;
    game.selected.splice(index, 1);
    if (game.pendingWild === tile) game.pendingWild = null;
    return true;
  }

  // Type a letter: pick the first free tile that shows it (a wild tile
  // is picked when no plain tile matches, and takes the typed letter).
  function typeLetter(letter) {
    if (game.over) return false;
    if (game.pendingWild) {
      game.pendingWild.assigned = letter;
      game.pendingWild = null;
      return true;
    }
    const plain = game.tray.find(
      (tile) => !tile.used && !tile.frozen && !tile.wild &&
        tile.letter === letter && !game.selected.includes(tile),
    );
    if (plain) return selectTile(plain);
    const wild = game.tray.find(
      (tile) => !tile.used && !tile.frozen && tile.wild && !game.selected.includes(tile),
    );
    if (wild) {
      selectTile(wild);
      wild.assigned = letter;
      return true;
    }
    return false;
  }

  function backspace() {
    const tile = game.selected[game.selected.length - 1];
    if (tile) deselectTile(tile);
  }

  function clearSelection() {
    game.selected = [];
    game.pendingWild = null;
  }

  // Stuck with a tray that spells nothing? Deal a fresh tray. It costs
  // 5 points and the combo, so it is a rescue, not a free shuffle.
  function redrawTray() {
    if (game.over) return false;
    game.score = Math.max(0, game.score - 5);
    game.combo = 0;
    clearSelection();
    game.tray = dealTray(random);
    game.feedback = { text: 'Fresh tiles! −5 points, combo reset. Find the hidden word!', kind: 'info' };
    return true;
  }

  // Replace the used tiles with fresh ones. Every WILD_EVERY_SECONDS a
  // wild tile ★ drops in instead of a plain letter.
  function refill() {
    for (const tile of game.tray) {
      if (!tile.used) continue;
      if (game.wildIn <= 0) {
        const fresh = makeTile('★', { wild: true });
        game.tray[game.tray.indexOf(tile)] = fresh;
        game.wildIn = WILD_EVERY_SECONDS;
      } else {
        game.tray[game.tray.indexOf(tile)] = makeTile(drawLetter(random));
      }
    }
  }

  function submitWord() {
    const word = currentWord();
    if (game.over) return null;
    game.attempts += 1;
    if (word.length < MIN_WORD_LENGTH) {
      game.combo = 0;
      clearSelection();
      game.feedback = { text: `"${word || '…'}" is too short — words need ${MIN_WORD_LENGTH}+ letters.`, kind: 'bad' };
      return game.feedback;
    }
    if (word.includes('★')) {
      game.combo = 0;
      game.feedback = { text: 'Your ★ wild tile needs a letter: click it, then press a letter key.', kind: 'bad' };
      return game.feedback;
    }
    if (!WORD_SET.has(word)) {
      game.combo = 0;
      clearSelection();
      game.feedback = { text: `"${word}" is not in the word list. Try another!`, kind: 'bad' };
      return game.feedback;
    }
    if (game.foundWords.some((entry) => entry.word === word)) {
      game.combo = 0;
      clearSelection();
      game.feedback = { text: `"${word}" — already found! Find a fresh one.`, kind: 'bad' };
      return game.feedback;
    }
    const points = scoreWord(word, game.combo);
    game.hits += 1;
    game.score += points;
    game.combo += 1;
    game.foundWords.push({ word, points });
    if (points > game.bestPoints) {
      game.bestPoints = points;
      game.bestWord = word;
    }
    const used = game.selected.slice();
    for (const tile of used) tile.used = true;
    clearSelection();
    // A 5+ letter word thaws the frozen tile.
    if (word.length >= FROZEN_UNLOCK_LENGTH) {
      for (const tile of game.tray) {
        if (tile.frozen) {
          tile.frozen = false;
          game.feedback = { text: `"${word}" +${points}! ❄ Thawed! The frozen tile is free.`, kind: 'good' };
          refill();
          return game.feedback;
        }
      }
    }
    game.feedback = { text: `"${word}" +${points}! ${game.combo > 1 ? `Combo x${game.combo}! ` : ''}Keep going!`, kind: 'good' };
    refill();
    return game.feedback;
  }

  // Advance the clock. Returns true the moment the round ends.
  function tick(seconds) {
    if (game.over) return true;
    game.elapsed += seconds;
    game.timeLeft -= seconds;
    game.wildIn -= seconds;
    if (game.timeLeft <= 0) {
      game.timeLeft = 0;
      game.over = true;
      clearSelection();
      game.feedback = { text: `Time's up! Final score ${game.score}.`, kind: 'info' };
      return true;
    }
    return false;
  }

  // A hint for the player: the longest word the current tray can spell.
  function hint() {
    const letters = game.tray
      .filter((tile) => !tile.used && !tile.frozen)
      .map((tile) => (tile.wild ? '★' : tile.letter));
    return findWord(letters);
  }

  reset();
  // Attach the actions to the state object itself (not a spread copy),
  // so callers always read the live score, timer and tray.
  Object.assign(game, {
    reset,
    tileLetter,
    currentWord,
    selectTile,
    deselectTile,
    typeLetter,
    backspace,
    clearSelection,
    submitWord,
    redrawTray,
    tick,
    hint,
    // Exposed for the screenshot autopilot: is this tray able to spell it?
    canSpellTray: (word) => canSpell(word, game.tray.filter((t) => !t.used && !t.frozen).map((t) => (t.wild ? '★' : t.letter))),
  });
  return game;
}
