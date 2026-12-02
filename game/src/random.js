// VOWEL VOID — deterministic randomness.
// The tile shuffle for a word is seeded by that word's own index, so every
// play of the game shows the same tiles: same game, same challenge, no luck.

// mulberry32: a small, fast, seeded PRNG.
export function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fisher–Yates shuffle driven by a seeded PRNG. Returns a new array.
export function seededShuffle(items, seed) {
  const out = [...items];
  const rand = mulberry32(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

// The tiles a word shows: its consonants, in order (tier 1), shuffled
// (tier 2), or shuffled with its decoy letter mixed in (tier 3).
// The seed is the word's position in the whole bank, so it never changes.
export function tilesFor(entry, globalIndex) {
  const letters = entry.word.replace(/[AEIOU]/g, '').split('');
  if (entry.tier === 1) return letters;
  const pool = entry.decoy ? [...letters, entry.decoy] : letters;
  return seededShuffle(pool, 1000 + globalIndex);
}
