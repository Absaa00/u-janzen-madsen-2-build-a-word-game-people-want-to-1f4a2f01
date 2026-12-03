# VOWEL VOID — Rescue 60 Words in 150 Seconds

[![make.fun · u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![rank](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Absaa00/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/rank.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)
[![reward](https://make.fun/badge/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/Absaa00/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01/reward.svg)](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01?utm_source=github&utm_medium=readme&utm_campaign=u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01)

A small, complete word game for the [make.fun](https://make.fun) competition
**“Build a Word Game People Want to Play”** — play it at
[make.fun](https://make.fun/bounty/u-janzen-madsen-2-build-a-word-game-people-want-to-1f4a2f01).

## The game in one line

Every word lost its vowels to the void — rescue 60 words in 150 seconds before the clock runs out.

## How to play

Open `game/index.html` in a desktop browser (or serve `game/` with any static
server). No install, no network, no setup.

- Read the clue, look at the leftover consonants and the word's shape, type the
  full word, press **Enter**.
- **Tier 1 · THE STRIP** — 20 words, vowels removed, letters in order
  (`PLNT` → **PLANT**).
- **Tier 2 · THE SHUFFLE** — 20 words, vowels removed and the consonants
  shuffled (`NDRG` → **GARDEN**).
- **Tier 3 · THE VOID** — 20 words, shuffled, and one tile is a liar: it
  belongs to no word (`R L P H N T` → **ELEPHANT**).
- **50 seconds** per tier. **3 strikes** ends a tier early.
- Scoring: **10 points a letter**, multiplied by your streak — up to double.
  **H** reveals a vowel for −15 points (2 per word). **Skip** passes but
  breaks your streak.
- Controls: type letters, **Enter** to answer, **H** for a hint; the buttons
  work with the mouse too.

The word order is fixed and every tile shuffle is seeded by the word's own
index, so every play deals the same challenge — the game is a fair race
against yourself and the clock.

## Files

- `game/index.html` + `game/styles.css` — the playable page.
- `game/src/config.js` — tiers, timing, scoring, ranks.
- `game/src/words.js` — the 60-word bank with 60 clues.
- `game/src/random.js` — the seeded shuffle (deterministic tiles).
- `game/src/input.js` — keyboard and button input.
- `game/src/render.js` — everything the player sees.
- `game/src/main.js` — the game: state, clock, scoring, three tiers.
- `main.ts` — the hand-in program: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json` with the house library.
- `screenshots/` — 4 real renders of the game in a browser.

## License

MIT — see [LICENSE](LICENSE).
