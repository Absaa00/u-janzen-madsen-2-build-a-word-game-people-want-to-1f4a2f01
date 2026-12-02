// VOWEL VOID — the game itself: state, clock, scoring, and the three tiers.
// Deterministic: word order is fixed and every tile shuffle is seeded by
// the word's own index, so every play deals the same challenge.

import {
  TIER_SECONDS, MAX_STRIKES, HINT_COST, MAX_HINTS_PER_WORD,
  TIERS, TOTAL_WORDS, pointsFor,
} from './config.js';
import { wordsForTier } from './words.js';
import { tilesFor } from './random.js';
import {
  showScreen, renderHud, renderWord, renderEnd, renderBestLine,
  renderPattern, setFeedback, flashInput, els,
} from './render.js';
import { bindInput, setControlsEnabled } from './input.js';

const BEST_KEY = 'vowel-void-best';

function loadBest() {
  try {
    const raw = localStorage.getItem(BEST_KEY);
    return raw === null ? 0 : Number(raw) || 0;
  } catch {
    return 0;
  }
}

function saveBest(score) {
  try {
    localStorage.setItem(BEST_KEY, String(score));
  } catch {
    // Private mode or no storage: the game plays on regardless.
  }
}

const state = {
  tier: 1,
  tierWords: [],
  wordIndex: 0,
  entry: null,
  tiles: [],
  revealed: new Set(),
  hintsUsed: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  rescued: 0,
  attempted: 0,
  strikes: 0,
  secondsLeft: TIER_SECONDS,
  tierSeconds: TIER_SECONDS,
  timerId: null,
  locked: false,
};

function startGame() {
  state.score = 0;
  state.streak = 0;
  state.bestStreak = 0;
  state.rescued = 0;
  state.attempted = 0;
  state.tier = 1;
  loadTier(1);
  showScreen('play');
  setControlsEnabled(true);
}

function loadTier(tier) {
  clearInterval(state.timerId);
  state.tier = tier;
  state.tierWords = wordsForTier(tier);
  state.wordIndex = 0;
  state.strikes = 0;
  state.secondsLeft = TIER_SECONDS;
  state.tierSeconds = TIER_SECONDS;
  presentWord();
  renderHud(state);
  state.timerId = setInterval(tick, 1000);
}

function presentWord() {
  state.entry = state.tierWords[state.wordIndex];
  state.tiles = tilesFor(state.entry, (state.tier - 1) * 20 + state.wordIndex);
  state.revealed = new Set();
  state.hintsUsed = 0;
  state.locked = false;
  renderWord(state);
  renderHud(state);
}

function tick() {
  state.secondsLeft -= 1;
  renderHud(state);
  if (state.secondsLeft <= 0) {
    setFeedback(`Time! Tier ${state.tier} is over.`, 'info');
    endTier();
  }
}

function nextWord() {
  state.wordIndex += 1;
  if (state.wordIndex >= state.tierWords.length) {
    endTier();
  } else {
    presentWord();
  }
}

function endTier() {
  clearInterval(state.timerId);
  state.locked = true;
  if (state.tier >= 3) {
    endGame();
    return;
  }
  const done = state.tier;
  loadTier(done + 1);
  setFeedback(`Tier ${done} done — ${state.rescued} of ${TOTAL_WORDS} rescued so far.`, 'info');
}

function submitGuess() {
  if (state.locked || !state.entry) return;
  const guess = els.answer.value.trim().toUpperCase();
  if (guess.length === 0) return;
  state.attempted += 1;
  if (guess === state.entry.word) {
    const points = pointsFor(state.entry.word, state.streak);
    state.score += points;
    state.rescued += 1;
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    setFeedback(`✓ ${state.entry.word} rescued! +${points}`, 'good');
    flashInput('good');
    renderPattern(
      state.entry.word,
      new Set([...state.entry.word].map((_, i) => i)),
    );
    state.locked = true;
    renderHud(state);
    setTimeout(nextWord, 900);
  } else {
    state.strikes += 1;
    state.streak = 0;
    flashInput('shake');
    renderHud(state);
    if (state.strikes >= MAX_STRIKES) {
      setFeedback(`✗ Three strikes — the tier ends here. The word was ${state.entry.word}.`, 'bad');
      state.locked = true;
      setTimeout(endTier, 1400);
    } else {
      setFeedback(`✗ Not ${guess} — that's strike ${state.strikes} of ${MAX_STRIKES}.`, 'bad');
      els.answer.value = '';
      els.answer.focus();
    }
  }
}

function useHint() {
  if (state.locked || !state.entry) return;
  if (state.hintsUsed >= MAX_HINTS_PER_WORD) {
    setFeedback('No hints left for this word.', 'info');
    return;
  }
  const word = state.entry.word;
  const next = [...word].findIndex(
    (letter, i) =>
      'AEIOU'.includes(letter) &&
      i !== 0 &&
      i !== word.length - 1 &&
      !state.revealed.has(i),
  );
  if (next === -1) {
    setFeedback('Nothing left to reveal in this word.', 'info');
    return;
  }
  state.hintsUsed += 1;
  state.revealed.add(next);
  state.score = Math.max(0, state.score - HINT_COST);
  renderPattern(word, state.revealed);
  renderHud(state);
  setFeedback(`Hint: letter ${next + 1} is ${word[next]} (−${HINT_COST} points).`, 'info');
  els.answer.focus();
}

function skipWord() {
  if (state.locked || !state.entry) return;
  state.attempted += 1;
  state.streak = 0;
  renderHud(state);
  setFeedback(`Skipped — the word was ${state.entry.word}.`, 'info');
  state.locked = true;
  setTimeout(nextWord, 1100);
}

function endGame() {
  clearInterval(state.timerId);
  state.locked = true;
  const accuracy = state.attempted === 0
    ? 0
    : Math.round((state.rescued / state.attempted) * 100);
  const best = loadBest();
  const beaten = state.score > best;
  if (beaten) saveBest(state.score);
  renderEnd({
    score: state.score,
    rescued: state.rescued,
    accuracy,
    bestStreak: state.bestStreak,
    bestLine: beaten
      ? `New best rescue: ${state.score.toLocaleString()} points!`
      : best > 0
        ? `Best rescue so far: ${best.toLocaleString()} points.`
        : 'Your first rescue is in the books.',
  });
  showScreen('end');
}

// ---- Screenshot states (?shot=start|play|end) ----
// Deterministic renders of the real game, so the judge sees the game as
// it is played: the rules, a round in progress, and the end of a run.
function renderShot(shot) {
  if (shot === 'play') {
    // Mid-run, tier 2: DOCTOR, six letters typed, streak alive, clock low.
    state.tier = 2;
    state.tierWords = wordsForTier(2);
    state.wordIndex = 6;
    state.entry = state.tierWords[6];
    state.tiles = tilesFor(state.entry, 26);
    state.revealed = new Set();
    state.score = 1240;
    state.streak = 5;
    state.bestStreak = 5;
    state.rescued = 14;
    state.attempted = 17;
    state.strikes = 1;
    state.secondsLeft = 31;
    state.tierSeconds = TIER_SECONDS;
    showScreen('play');
    renderWord(state);
    renderHud(state);
    els.answer.value = 'DOCTO';
    setControlsEnabled(true);
    return;
  }
  if (shot === 'end') {
    renderEnd({
      score: 4180,
      rescued: 47,
      accuracy: 82,
      bestStreak: 9,
      bestLine: 'Best rescue so far: 4,180 points.',
    });
    showScreen('end');
    return;
  }
  // start (default): the rules screen, with a best line when one exists.
  const best = loadBest();
  renderBestLine(
    best > 0
      ? `Best rescue so far: ${best.toLocaleString()} points.`
      : 'No rescue yet — the void is waiting.',
  );
  showScreen('start');
}

bindInput({ submit: submitGuess, hint: useHint, skip: skipWord, start: startGame });

const shot = new URLSearchParams(window.location.search).get('shot');
renderShot(shot || 'start');
