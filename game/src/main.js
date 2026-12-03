// Boot and the one loop: input is read every frame, the world advances
// in fixed 1/60 s steps (several in a slow frame, none in a fast one),
// and the renderer paints what is there. The game moves between four
// screens: title, play, paused and game over.
//
// ?seed=N fixes the dealing. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { BEST_KEY, ROUND_SECONDS, STEP } from './config.js';
import { createRandom } from './random.js';
import { createGame } from './state.js';
import { ACTION_CONFIRM, ACTION_PAUSE, createInput } from './input.js';
import { createRenderer, SCREEN_OVER, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE } from './render.js';
import { stageShot } from './shots.js';

/** The longest frame the loop catches up on; a longer stall (a hidden tab) is dropped, not replayed. */
const MAX_FRAME = 0.25;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const root = document.getElementById('app');
const status = document.getElementById('status');
const game = createGame(createRandom(seed));
const renderer = createRenderer(root);

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, game);
  let painted = 0;
  function paint() {
    renderer.draw(game, scene.screen, scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(game);
  let screen = SCREEN_TITLE;
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each hit.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    game.reset();
    accumulator = 0;
    screen = SCREEN_PLAY;
    announce(`Playing. ${ROUND_SECONDS} seconds.`);
  }

  function endGame() {
    screen = SCREEN_OVER;
    if (game.score > best) {
      best = game.score;
      saveBest(best);
    }
    announce(`Game over. Score ${game.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    if (actions & ACTION_CONFIRM && screen === SCREEN_PLAY) {
      const feedback = game.submitWord();
      if (feedback) announce(feedback.text);
    } else if (actions & ACTION_CONFIRM && (screen === SCREEN_TITLE || screen === SCREEN_OVER)) startGame();
    else if (actions & ACTION_PAUSE && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    } else if (actions & (ACTION_PAUSE | ACTION_CONFIRM) && screen === SCREEN_PAUSED) {
      screen = SCREEN_PLAY;
      announce('Playing.');
    }
  }

  function handleClicks(event) {
    const tileButton = event.target.closest('[data-tile]');
    if (tileButton) {
      const tile = game.tray.find((candidate) => candidate.id === Number(tileButton.dataset.tile));
      if (tile) input.handleTileClick(tile);
      return;
    }
    if (event.target.closest('#start-button') || event.target.closest('#again-button')) startGame();
    else if (event.target.closest('#submit-button')) {
      const feedback = game.submitWord();
      if (feedback) announce(feedback.text);
    } else if (event.target.closest('#clear-button')) game.clearSelection();
    else if (event.target.closest('#redraw-button')) {
      game.redrawTray();
      announce(game.feedback.text);
    } else if (event.target.closest('#hint-button')) {
      const hint = game.hint();
      game.feedback = hint
        ? { text: `💡 Hint: your tray can spell "${hint}".`, kind: 'info' }
        : { text: '💡 Hint: no word in this tray — submit anything to get fresh tiles.', kind: 'info' };
      announce(game.feedback.text);
    } else if (screen === SCREEN_PAUSED) screen = SCREEN_PLAY;
  }

  root.addEventListener('click', handleClicks);

  // The DOM is re-rendered only when something visible changed (score,
  // selection, feedback or tray) — repainting the whole board every
  // frame, or every second for the clock, would replace the button
  // under a player's finger between mousedown and mouseup and eat the
  // click. The clock is updated in place instead (see updateTimer).
  let lastSignature = '';
  function signature() {
    return [
      screen,
      game.score,
      game.combo,
      game.currentWord(),
      game.feedback.text,
      game.tray.map((tile) => `${tile.id}:${game.tileLetter(tile)}:${tile.frozen ? 'f' : ''}:${tile.used ? 'u' : ''}`).join(','),
      game.foundWords.length,
    ].join('|');
  }

  // The one thing that changes every frame: paint the timer straight
  // onto the nodes that are already there, without rebuilding the board.
  function updateTimer() {
    const timerBox = root.querySelector('.hud-box.timer');
    if (!timerBox) return;
    const seconds = timerBox.querySelector('b');
    const bar = timerBox.querySelector('i');
    if (seconds) seconds.textContent = `${Math.ceil(game.timeLeft)}s`;
    if (bar) bar.style.width = `${(game.timeLeft / ROUND_SECONDS) * 100}%`;
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    if (screen === SCREEN_TITLE || screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (screen === SCREEN_TITLE || screen === SCREEN_PLAY)) {
        if (screen === SCREEN_PLAY && game.tick(STEP)) endGame();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    const nextSignature = signature();
    if (nextSignature !== lastSignature) {
      lastSignature = nextSignature;
      renderer.draw(game, screen, best);
    }
    updateTimer();
  }

  // Leaving the tab pauses a running game rather than letting time run out unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && screen === SCREEN_PLAY) {
      screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Anagram Avalanche. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
