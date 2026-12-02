// VOWEL VOID — the word bank: 60 words, 60 clues, 3 tiers of 20.
// Each word carries its stripped form (consonants only) and, in tier 3,
// one decoy letter that belongs to no word. The clue plus the word's
// first and last letters make every word uniquely solvable.

// Strip the vowels out of a word (A E I O U), keeping the consonants.
export function stripVowels(word) {
  return word.replace(/[AEIOU]/g, '');
}

export const WORDS = [
  // ---- Tier 1 · THE STRIP: stripped, letters in order ----
  { tier: 1, word: 'PLANT', clue: 'It grows in a garden and drinks sunlight.' },
  { tier: 1, word: 'BRAVE', clue: 'Fearless in the face of danger.' },
  { tier: 1, word: 'STONE', clue: 'A small rock you might skip across a pond.' },
  { tier: 1, word: 'MUSIC', clue: 'Melody and rhythm you can hum.' },
  { tier: 1, word: 'WATER', clue: 'You drink it, swim in it, and it falls as rain.' },
  { tier: 1, word: 'LIGHT', clue: 'It chases the dark away.' },
  { tier: 1, word: 'DREAM', clue: 'A movie your mind plays while you sleep.' },
  { tier: 1, word: 'CLOUD', clue: 'A fluffy white shape drifting in the sky.' },
  { tier: 1, word: 'HORSE', clue: "A rider's four-legged friend that says neigh." },
  { tier: 1, word: 'GREEN', clue: 'The colour of fresh grass and leaves.' },
  { tier: 1, word: 'SMILE', clue: "What your face does when you're happy." },
  { tier: 1, word: 'DANCE', clue: 'Move your feet to the music.' },
  { tier: 1, word: 'HEART', clue: 'It beats in your chest and it loves.' },
  { tier: 1, word: 'RIVER', clue: 'It flows to the sea.' },
  { tier: 1, word: 'FLAME', clue: "A candle's dancing tongue." },
  { tier: 1, word: 'SUGAR', clue: 'Sweet crystals for your tea.' },
  { tier: 1, word: 'PAPER', clue: 'You write on it, fold it — paper planes fly from it.' },
  { tier: 1, word: 'TABLE', clue: 'You eat dinner on it.' },
  { tier: 1, word: 'BREAD', clue: 'Baked daily, best with butter.' },
  { tier: 1, word: 'QUEEN', clue: 'She wears the crown.' },
  // ---- Tier 2 · THE SHUFFLE: stripped, consonants shuffled ----
  { tier: 2, word: 'GARDEN', clue: 'Where flowers grow behind the house.' },
  { tier: 2, word: 'BANANA', clue: 'A yellow fruit monkeys love.' },
  { tier: 2, word: 'GUITAR', clue: 'Six strings and a hole in the middle.' },
  { tier: 2, word: 'ROCKET', clue: 'It blasts off to the stars.' },
  { tier: 2, word: 'WINTER', clue: 'Snow season, hot chocolate weather.' },
  { tier: 2, word: 'SUMMER', clue: 'Sunshine, ice cream, and no school.' },
  { tier: 2, word: 'DOCTOR', clue: 'They listen to your heartbeat.' },
  { tier: 2, word: 'BRIDGE', clue: 'It spans a river so cars can cross.' },
  { tier: 2, word: 'CASTLE', clue: "A king's stone home with towers." },
  { tier: 2, word: 'SILVER', clue: 'Second place, shiny grey metal.' },
  { tier: 2, word: 'GOLDEN', clue: 'Like a medal, or the hour before sunset.' },
  { tier: 2, word: 'MARKET', clue: 'Stalls full of fruit, bread and bargains.' },
  { tier: 2, word: 'CIRCLE', clue: 'Round like a wheel, no corners at all.' },
  { tier: 2, word: 'BOTTLE', clue: 'It holds your water.' },
  { tier: 2, word: 'CANDLE', clue: 'Wax, wick, and a little flame.' },
  { tier: 2, word: 'DESERT', clue: 'Sand for miles and a blazing sun.' },
  { tier: 2, word: 'FOREST', clue: 'A crowd of trees.' },
  { tier: 2, word: 'ISLAND', clue: 'Land with water all around it.' },
  { tier: 2, word: 'JUNGLE', clue: 'Wild, green, and full of monkeys.' },
  { tier: 2, word: 'RAINBOW', clue: 'Colour arched across the sky after rain.' },
  // ---- Tier 3 · THE VOID: stripped, shuffled, one decoy letter ----
  { tier: 3, word: 'ELEPHANT', decoy: 'R', clue: 'The biggest land animal, with a trunk.' },
  { tier: 3, word: 'COMPUTER', decoy: 'L', clue: 'It runs your games and your homework.' },
  { tier: 3, word: 'KEYBOARD', decoy: 'T', clue: 'You type on it all day.' },
  { tier: 3, word: 'SUNSHINE', decoy: 'P', clue: 'Warm light on a clear day.' },
  { tier: 3, word: 'CHOCOLATE', decoy: 'R', clue: 'Sweet, brown, and melts in your pocket.' },
  { tier: 3, word: 'BUTTERFLY', decoy: 'N', clue: "A caterpillar's colourful second act." },
  { tier: 3, word: 'FIREWORKS', decoy: 'L', clue: "Booms of light on New Year's Eve." },
  { tier: 3, word: 'SANDWICH', decoy: 'R', clue: 'Bread on top, bread below, lunch between.' },
  { tier: 3, word: 'MOUNTAIN', decoy: 'R', clue: 'So tall its peak wears a snow hat.' },
  { tier: 3, word: 'TREASURE', decoy: 'L', clue: 'Pirates bury it; maps mark it with an X.' },
  { tier: 3, word: 'HAMBURGER', decoy: 'T', clue: 'A bun, a patty, and fries on the side.' },
  { tier: 3, word: 'PINEAPPLE', decoy: 'R', clue: 'Spiky outside, sweet and yellow inside.' },
  { tier: 3, word: 'STRAWBERRY', decoy: 'L', clue: 'A red heart-shaped berry with its seeds outside.' },
  { tier: 3, word: 'BASKETBALL', decoy: 'R', clue: 'Bounce it, shoot it, swish.' },
  { tier: 3, word: 'SNOWFLAKE', decoy: 'R', clue: 'No two are ever alike, or so they say.' },
  { tier: 3, word: 'LIGHTHOUSE', decoy: 'R', clue: 'It warns ships away from the rocks.' },
  { tier: 3, word: 'WATERFALL', decoy: 'S', clue: 'A river taking a leap off a cliff.' },
  { tier: 3, word: 'DRAGONFLY', decoy: 'S', clue: 'A helicopter with wings, born near ponds.' },
  { tier: 3, word: 'CROCODILE', decoy: 'S', clue: 'A toothy river reptile with a long snout.' },
  { tier: 3, word: 'KANGAROO', decoy: 'L', clue: 'It hops across Australia with a joey in its pouch.' },
];

export function wordsForTier(tier) {
  return WORDS.filter((entry) => entry.tier === tier);
}
