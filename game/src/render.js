// VOWEL VOID — rendering: every pixel the player sees, in one place.

import { TIERS, TOTAL_WORDS, rankFor } from './config.js';

const $ = (id) => document.getElementById(id);

export const screens = {
  start: $('screen-start'),
  play: $('screen-play'),
  end: $('screen-end'),
};

export function showScreen(name) {
  for (const [key, el] of Object.entries(screens)) {
    el.hidden = key !== name;
  }
}

// HUD: score, streak multiplier, rescued count, seconds left.
export function renderHud(state) {
  $('hud-score').textContent = String(state.score);
  $('hud-streak').textContent = '×' + (1 + Math.min(state.streak, 10) * 0.1).toFixed(1);
  $('hud-rescued').textContent = `${state.rescued} / ${TOTAL_WORDS}`;
  const timeEl = $('hud-time');
  timeEl.textContent = `${state.secondsLeft}s`;
  timeEl.classList.toggle('warn', state.secondsLeft <= 10);
  const fill = $('timer-fill');
  fill.style.width = `${(state.secondsLeft / state.tierSeconds) * 100}%`;
  fill.classList.toggle('low', state.secondsLeft <= 10);
}

export function renderBestLine(text) {
  $('best-line').textContent = text;
}

// The word's shape: first and last letters shown, the rest dots until
// a hint reveals a vowel. `revealed` is a set of indexes already shown.
export function renderPattern(word, revealed) {
  const box = $('pattern');
  box.innerHTML = '';
  for (let i = 0; i < word.length; i++) {
    const slot = document.createElement('div');
    slot.className = 'slot';
    if (i === 0 || i === word.length - 1) {
      slot.textContent = word[i];
      slot.classList.add('given');
    } else if (revealed.has(i)) {
      slot.textContent = word[i];
      slot.classList.add('revealed');
    } else {
      slot.textContent = '·';
      slot.classList.add('hidden');
    }
    box.appendChild(slot);
  }
}

// The leftover consonant tiles the void dropped.
export function renderTiles(tiles) {
  const box = $('tiles');
  box.innerHTML = '';
  for (const letter of tiles) {
    const tile = document.createElement('div');
    tile.className = 'tile';
    tile.textContent = letter;
    box.appendChild(tile);
  }
}

export function renderWord(state) {
  const tier = TIERS[state.tier - 1];
  $('tier-name').textContent = `Tier ${state.tier} · ${tier.name}`;
  $('tier-rule').textContent = tier.rule;
  $('progress-label').textContent = `Word ${state.wordIndex + 1} of ${state.tierWords.length} · Tier ${state.tier} of 3`;
  $('progress-fill').style.width = `${(state.wordIndex / state.tierWords.length) * 100}%`;
  $('clue').textContent = state.entry.clue;
  renderPattern(state.entry.word, state.revealed);
  renderTiles(state.tiles);
  $('tiles-caption').textContent = state.tier === 3
    ? 'The void left these behind — one of them is lying: it belongs to no word.'
    : 'The void left these behind — add the missing vowels back.';
  const input = $('answer');
  input.value = '';
  input.maxLength = state.entry.word.length;
  input.classList.remove('shake', 'good');
  renderStrikes(state.strikes);
  setFeedback('', '');
  input.focus();
}

export function renderStrikes(strikes) {
  const box = $('strikes');
  box.innerHTML = '';
  for (let i = 0; i < 3; i++) {
    const dot = document.createElement('span');
    dot.className = 'dot' + (i < strikes ? ' hit' : '');
    dot.textContent = '●';
    box.appendChild(dot);
  }
}

export function setFeedback(text, kind) {
  const el = $('feedback');
  el.textContent = text;
  el.className = 'feedback' + (kind ? ` ${kind}` : '');
}

export function flashInput(kind) {
  const input = $('answer');
  input.classList.remove('shake', 'good');
  // Force the animation to restart when the same class is set twice.
  void input.offsetWidth;
  input.classList.add(kind);
}

export function renderEnd(stats) {
  const rank = rankFor(stats.rescued);
  $('end-rank').textContent = rank.title;
  $('end-line').textContent = rank.line;
  $('end-score').textContent = String(stats.score);
  $('end-rescued').textContent = `${stats.rescued} / ${TOTAL_WORDS}`;
  $('end-accuracy').textContent = `${stats.accuracy}%`;
  $('end-streak').textContent = String(stats.bestStreak);
  $('end-best').textContent = stats.bestLine;
}

export const els = {
  answer: $('answer'),
  btnStart: $('btn-start'),
  btnAgain: $('btn-again'),
  btnSubmit: $('btn-submit'),
  btnHint: $('btn-hint'),
  btnSkip: $('btn-skip'),
};
