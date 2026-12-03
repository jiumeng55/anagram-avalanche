// A tiny seeded random generator (mulberry32), so a seed always deals
// the same trays. The game uses it for every random choice, which is
// what makes the ?shot= scenes reproducible.
export function createRandom(seed) {
  let value = seed >>> 0;
  return function next() {
    value = (value + 0x6d2b79f5) >>> 0;
    let t = value;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Pick one item from an array with the seeded generator.
export function pick(random, items) {
  return items[Math.floor(random() * items.length)];
}

// Shuffle a copy of an array in place, with the seeded generator.
export function shuffle(random, items) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    const held = copy[index];
    copy[index] = copy[other];
    copy[other] = held;
  }
  return copy;
}
