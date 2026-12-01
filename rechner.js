'use strict';

const input = document.getElementById('fenster');
const minus = document.getElementById('minus');
const plus = document.getElementById('plus');
const sum = document.getElementById('sum');
const formula = document.getElementById('formula');
const error = document.getElementById('error');
const rate = 4n;
const number = new Intl.NumberFormat('de-DE');

function readCount() {
  const value = input.value.trim();
  return /^\d+$/.test(value) ? BigInt(value) : null;
}

function updateEstimate() {
  const count = readCount();
  const invalid = count === null && input.value.trim() !== '';
  error.hidden = !invalid;
  input.setAttribute('aria-invalid', String(invalid));
  minus.disabled = count === null || count === 0n;
  plus.disabled = invalid;
  const amount = count === null ? '–' : number.format(count * rate);
  sum.textContent = count === null ? amount : amount + ' €';
  sum.classList.toggle('long-amount', amount.length > 8);
  formula.textContent = count === null
    ? 'Fensteranzahl eingeben'
    : number.format(count) + ' Fenster × ' + rate + ' €';
}

function step(amount) {
  const count = readCount();
  if (count === null && input.value.trim() !== '') return;
  const next = (count ?? 0n) + amount;
  input.value = String(next < 0n ? 0n : next);
  updateEstimate();
}

input.addEventListener('input', updateEstimate);
input.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
    event.preventDefault();
    step(event.key === 'ArrowUp' ? 1n : -1n);
  }
});
minus.addEventListener('click', () => step(-1n));
plus.addEventListener('click', () => step(1n));
updateEstimate();
