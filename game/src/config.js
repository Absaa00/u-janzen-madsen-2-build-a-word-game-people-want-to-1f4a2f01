// VOWEL VOID — game configuration.
// One small, complete word game: rescue 60 words in 150 seconds.
// Three tiers, 20 words each, 50 seconds a tier. No network, no setup.

export const GAME_TITLE = 'VOWEL VOID';
export const GAME_TAGLINE = 'Rescue 60 words in 150 seconds — the vowels are gone, the clock is not waiting.';

export const TIER_SECONDS = 50;
export const WORDS_PER_TIER = 20;
export const TOTAL_WORDS = 60;
export const TOTAL_SECONDS = TIER_SECONDS * 3;
export const MAX_STRIKES = 3;
export const HINT_COST = 15;
export const MAX_HINTS_PER_WORD = 2;

export const TIERS = [
  {
    id: 1,
    name: 'THE STRIP',
    rule: 'Vowels removed, letters in order. Add the vowels back.',
    twist: 'ordered',
  },
  {
    id: 2,
    name: 'THE SHUFFLE',
    rule: 'Vowels removed and the consonants shuffled. Unscramble them, then add the vowels.',
    twist: 'shuffled',
  },
  {
    id: 3,
    name: 'THE VOID',
    rule: 'Vowels removed, consonants shuffled, and one tile is a liar — it belongs to no word.',
    twist: 'shuffled-decoy',
  },
];

// Points: 10 per letter of the rescued word, times a streak multiplier
// that grows 10% per consecutive rescue and caps at double.
export function pointsFor(word, streak) {
  const mult = 1 + Math.min(streak, 10) * 0.1;
  return Math.round(word.length * 10 * mult);
}

export const RANKS = [
  { min: 60, title: 'LEGEND OF THE VOID', line: 'Every last vowel, rescued. The void fears you now.' },
  { min: 55, title: 'Grand Vault-Breaker', line: 'Nearly flawless — the void barely kept a word.' },
  { min: 45, title: 'Vowel Vigilante', line: 'The vowels sleep safe tonight because of you.' },
  { min: 30, title: 'Word Rescuer', line: 'A solid rescue. The void still owes you a few words.' },
  { min: 15, title: 'Consonant Cadet', line: 'You cracked the easy vaults. The deep void awaits.' },
  { min: 0, title: 'Vowel Voidling', line: 'The void kept most of its words — come back and take them.' },
];

export function rankFor(rescued) {
  for (const rank of RANKS) {
    if (rescued >= rank.min) return rank;
  }
  return RANKS[RANKS.length - 1];
}
