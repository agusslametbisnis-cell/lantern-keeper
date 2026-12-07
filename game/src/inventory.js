// inventory.js — the satchel strip at the bottom of the screen.
// Two objects are the heart of the puzzle (key and oil); a third,
// the matches, joins them once the chest is open. Icons are small
// inline SVGs, so they render identically on any machine.

import { inventoryOf } from './puzzle.js';

const slotsEl = document.getElementById('slots');

const ITEMS = {
  key: {
    name: 'Brass key',
    svg: '<svg viewBox="0 0 32 32" width="30" height="30"><circle cx="10" cy="10" r="6" fill="none" stroke="#ffd98a" stroke-width="3"/><path d="M14 14 L28 28 M24 24 l3 -3 M20 20 l3 -3" stroke="#ffd98a" stroke-width="3" fill="none"/></svg>',
  },
  oil: {
    name: 'Oil can',
    svg: '<svg viewBox="0 0 32 32" width="30" height="30"><path d="M8 14 h12 v12 a2 2 0 0 1 -2 2 h-8 a2 2 0 0 1 -2 -2 z" fill="#c9a86a"/><path d="M20 16 l6 -6 v6 h-4" fill="none" stroke="#c9a86a" stroke-width="2.5"/><rect x="12" y="8" width="6" height="6" fill="#8a6d3b"/></svg>',
  },
  matches: {
    name: 'Matches',
    svg: '<svg viewBox="0 0 32 32" width="30" height="30"><path d="M10 28 L20 6 M14 28 L24 6 M18 28 L28 6" stroke="#e8c98a" stroke-width="3"/><circle cx="20" cy="5" r="2.5" fill="#e2574c"/><circle cx="24" cy="5" r="2.5" fill="#e2574c"/><circle cx="28" cy="5" r="2.5" fill="#e2574c"/></svg>',
  },
};

export function renderInventory(state, onSelect) {
  const items = inventoryOf(state);
  slotsEl.innerHTML = '';
  for (const id of items) {
    const item = ITEMS[id];
    const slot = document.createElement('div');
    slot.className = 'slot' + (state.selected === id ? ' selected' : '');
    slot.innerHTML = `<span class="icon">${item.svg}</span><span>${item.name}</span>`;
    slot.title = `Use the ${item.name.toLowerCase()} on something`;
    slot.addEventListener('click', () => onSelect(id));
    slotsEl.appendChild(slot);
  }
  // Keep three slots visible so the strip never jumps around.
  while (slotsEl.children.length < 3) {
    const slot = document.createElement('div');
    slot.className = 'slot empty';
    slot.innerHTML = '<span class="icon"></span><span>&nbsp;</span>';
    slotsEl.appendChild(slot);
  }
}

export function itemName(id) {
  return ITEMS[id] ? ITEMS[id].name : id;
}
