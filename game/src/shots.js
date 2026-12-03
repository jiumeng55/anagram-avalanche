// The screenshot scenes behind ?shot=start|play|end. Each scene plays
// the real rules forward from a fresh game with the seeded random
// generator, so the frame is what a short game really looks like and the
// same seed always gives the same frame. No state is faked: the play
// scene submits real words through submitWord(), the end scene plays
// until the real timer runs out.
import { STEP } from './config.js';
import { findWord } from './words.js';
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './render.js';

// Play the tray in front of us: find the longest word it can spell
// that has not been found yet, click its tiles in order, submit it.
// Returns the word or null.
function playBestWord(game) {
  const letters = game.tray
    .filter((tile) => !tile.used && !tile.frozen)
    .map((tile) => (tile.wild ? '★' : tile.letter));
  const found = new Set(game.foundWords.map((entry) => entry.word));
  const word = findWord(letters, 3, found);
  if (!word) return null;
  const pool = game.tray.filter((tile) => !tile.used && !tile.frozen);
  for (const letter of word) {
    const exact = pool.find((tile) => !tile.wild && tile.letter === letter && !game.selected.includes(tile));
    if (exact) {
      game.selectTile(exact);
      continue;
    }
    const wild = pool.find((tile) => tile.wild && !game.selected.includes(tile));
    if (wild) {
      game.selectTile(wild);
      wild.assigned = letter;
    }
  }
  game.submitWord();
  return word;
}

// Run the clock forward in fixed steps, submitting a word whenever the
// tray offers one, dealing fresh tiles when it offers none, until the
// round ends or the step budget runs out. One move every few seconds:
// the autopilot plays at a good human's pace, not a machine's.
function autoplay(game, seconds) {
  const steps = Math.floor(seconds / STEP);
  let cooldown = 0;
  for (let index = 0; index < steps; index += 1) {
    if (game.over) break;
    cooldown -= STEP;
    if (game.selected.length === 0 && cooldown <= 0) {
      if (playBestWord(game) === null) game.redrawTray();
      cooldown = 5;
    }
    game.tick(STEP);
  }
}

/**
 * Set `game` to the named scene (start, play or end; any other name is
 * start) and return the screen to draw over it and the best score to show.
 */
export function stageShot(name, game) {
  game.reset();
  if (name !== 'play' && name !== 'end') {
    // Title scene: let the title screen's tray settle for a few seconds.
    for (let index = 0; index < 5 / STEP; index += 1) game.tick(0);
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    // Mid-round: play ~43 seconds of real game, then start building one
    // more word so the shot shows a word in progress and its feedback.
    autoplay(game, 43);
    const letters = game.tray
      .filter((tile) => !tile.used && !tile.frozen)
      .map((tile) => (tile.wild ? '★' : tile.letter));
    const found = new Set(game.foundWords.map((entry) => entry.word));
    const word = findWord(letters, 4, found) ?? findWord(letters, 3, found);
    if (word) {
      const pool = game.tray.filter((tile) => !tile.used && !tile.frozen);
      for (const letter of word.slice(0, -1)) {
        const exact = pool.find((tile) => !tile.wild && tile.letter === letter && !game.selected.includes(tile));
        if (exact) game.selectTile(exact);
        else {
          const wild = pool.find((tile) => tile.wild && !game.selected.includes(tile));
          if (wild) {
            game.selectTile(wild);
            wild.assigned = letter;
          }
        }
      }
    }
    return { screen: SCREEN_PLAY, best: game.score };
  }
  // End scene: play the whole round out for real.
  autoplay(game, 120);
  return { screen: SCREEN_OVER, best: game.score };
}
