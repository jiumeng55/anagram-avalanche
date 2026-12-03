// Input: keyboard and mouse, turned into game actions. One file, one
// job: it reads the player and tells the game what happened, and never
// touches the score, the timer or the screen itself.
export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;

export function createInput(game) {
  let actions = 0;

  function handleKey(event) {
    const key = event.key;
    if (key === 'Enter' || key === ' ') {
      actions |= ACTION_CONFIRM;
      event.preventDefault();
      return;
    }
    if (key === 'Escape' || key === 'p' || key === 'P') {
      actions |= ACTION_PAUSE;
      return;
    }
    if (key === 'Backspace') {
      game.backspace();
      event.preventDefault();
      return;
    }
    if (/^[a-zA-Z]$/.test(key)) {
      game.typeLetter(key.toUpperCase());
    }
  }

  // A tile click: select it, or deselect it when it is already in the word.
  function handleTileClick(tile) {
    if (game.selected.includes(tile)) game.deselectTile(tile);
    else game.selectTile(tile);
  }

  window.addEventListener('keydown', handleKey);

  return {
    // Actions pressed since the last read (confirm / pause), then cleared.
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    handleTileClick,
    destroy() {
      window.removeEventListener('keydown', handleKey);
    },
  };
}
