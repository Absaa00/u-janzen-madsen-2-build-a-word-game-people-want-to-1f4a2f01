// VOWEL VOID — input: keyboard and buttons, wired to the game's actions.
// Type letters, Enter to answer, H for a hint. Mouse works for every button.

import { els } from './render.js';

// Keep the answer box to letters only, uppercased, at the word's length.
export function bindInput(actions) {
  els.answer.addEventListener('input', () => {
    const clean = els.answer.value.toUpperCase().replace(/[^A-Z]/g, '');
    if (clean !== els.answer.value) els.answer.value = clean;
  });

  els.answer.addEventListener('keydown', (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      actions.submit();
    }
  });

  // H anywhere on the page buys a hint (unless the player is typing in the
  // answer box — there the H is just a letter, handled by the input itself).
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'h' && event.key !== 'H') return;
    if (document.activeElement === els.answer) return;
    if (els.btnHint.disabled) return;
    event.preventDefault();
    actions.hint();
  });

  els.btnSubmit.addEventListener('click', () => actions.submit());
  els.btnHint.addEventListener('click', () => actions.hint());
  els.btnSkip.addEventListener('click', () => actions.skip());
  els.btnStart.addEventListener('click', () => actions.start());
  els.btnAgain.addEventListener('click', () => actions.start());
}

export function setControlsEnabled(enabled) {
  els.answer.disabled = !enabled;
  els.btnSubmit.disabled = !enabled;
  els.btnHint.disabled = !enabled;
  els.btnSkip.disabled = !enabled;
}
