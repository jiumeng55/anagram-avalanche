// Anagram Avalanche: the numbers that tune one round.
// One file, one job: every tunable constant lives here so the other
// files read plain names instead of magic numbers.
export const ROUND_SECONDS = 90;
export const TRAY_SIZE = 7;
export const MIN_WORD_LENGTH = 3;
export const FROZEN_UNLOCK_LENGTH = 5;
export const WILD_EVERY_SECONDS = 20;
export const STEP = 1 / 60;
export const BEST_KEY = 'anagram-avalanche-best';

// Scrabble-style letter values: common letters are cheap, rare ones pay.
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8,
  K: 5, L: 1, M: 3, N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1,
  U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

// How often each letter shows up in the tile bag, Scrabble-style.
export const LETTER_BAG =
  'AAAAAAAAABBCCDDDDEEEEEEEEEEEEFFGGGHHIIIIIIIIIJKLLLLMMNNNNNNOOOOOOOOPPQRRRRRRSSSSTTTTTTUUUUVVWWXYYZ';
