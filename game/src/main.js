// main.js — boots The Lantern Keeper: the render loop, mouse and
// keyboard input, the storm timer, and every click the player makes.

import { paintScene } from './scene.js';
import { drawMaro } from './character.js';
import { HOTSPOTS, hotspotAt, drawHoverGlow } from './hotspots.js';
import { renderInventory, itemName } from './inventory.js';
import { say, sayNow } from './dialogue.js';
import { freshState, maroLine, STORM_SECONDS } from './puzzle.js';
import { playPickup, playUse, playWrong, playWin } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const tooltip = document.getElementById('tooltip');
const stormTimeEl = document.getElementById('storm-time');
const endingEl = document.getElementById('ending');
const endingTitleEl = document.getElementById('ending-title');
const endingTextEl = document.getElementById('ending-text');

const state = freshState();
let hovered = null;

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
if (shot === 'mid') {
  state.hasKey = true;
  state.hasOil = true;
} else if (shot === 'win') {
  state.hasKey = true;
  state.hasOil = true;
  state.chestOpen = true;
  state.hasMatches = true;
  state.lanternOiled = true;
  state.lanternLit = true;
  state.over = true;
  state.won = true;
}

function refreshInventory() {
  renderInventory(state, (id) => {
    state.selected = state.selected === id ? null : id;
    refreshInventory();
    say('You', state.selected ? `You hold the ${itemName(id).toLowerCase()}. Click something to use it.` : 'You put it away.');
  });
}

function endGame(won) {
  state.over = true;
  state.won = won;
  const minutes = Math.floor(state.elapsed / 60);
  const seconds = String(state.elapsed % 60).padStart(2, '0');
  if (won) {
    playWin();
    endingTitleEl.textContent = 'The beacon is lit!';
    endingTextEl.textContent = `Maro laughs as the light sweeps the sea. You lit the beacon in ${state.clicks} clicks and ${minutes}:${seconds}. The ships will find their way home tonight.`;
  } else {
    endingTitleEl.textContent = 'The storm hits...';
    endingTextEl.textContent = 'Rain lashes the porch and the dark swallows the coast. The lantern was never lit. Maro pats your shoulder: "Again — quicker this time."';
  }
  endingEl.classList.remove('hidden');
}

function useOn(spot) {
  const item = state.selected;
  state.clicks++;
  if (spot.id === 'lantern') {
    if (item === 'oil' && !state.lanternOiled) {
      state.lanternOiled = true;
      playUse();
      say('Maro, the keeper', 'Oil glugs into the lantern. Now she only needs a flame.');
    } else if (item === 'matches' && state.lanternOiled && !state.lanternLit) {
      state.lanternLit = true;
      say('Maro, the keeper', 'Look at her burn! The ships will see us tonight. Thank you, friend.');
      endGame(true);
    } else if (item === 'matches' && !state.lanternOiled) {
      state.wrongUses++;
      playWrong();
      say('You', 'The wick is bone dry. A match would do nothing — it needs oil first.');
    } else if (item) {
      state.wrongUses++;
      playWrong();
      say('You', `The ${itemName(item).toLowerCase()} does nothing to the lantern.`);
    } else if (state.lanternLit) {
      say('Maro, the keeper', 'She burns bright. Best light on this coast, and you lit her.');
    } else if (state.lanternOiled) {
      say('You', 'The lantern is full of oil. It only needs a flame now.');
    } else {
      say('You', 'The old brass lantern hangs dark by the door. It smells faintly of oil.');
    }
  } else if (spot.id === 'chest') {
    if (item === 'key' && !state.chestOpen) {
      state.chestOpen = true;
      state.hasMatches = true;
      playUse();
      say('Maro, the keeper', 'Inside, wrapped in oilcloth: a box of matches, dry as bone. The chest kept them safe.');
    } else if (item) {
      state.wrongUses++;
      playWrong();
      say('You', `The ${itemName(item).toLowerCase()} does nothing to the chest.`);
    } else if (state.chestOpen) {
      say('You', 'The chest stands open, empty now but for salt and old rope.');
    } else {
      say('You', 'Locked tight. The keyhole is small and brass — a small brass key would fit.');
    }
  } else if (spot.id === 'rug') {
    if (!state.hasKey) {
      state.hasKey = true;
      playPickup();
      say('You', 'Under the rug: a brass key, green with age. It must open something here.');
    } else {
      say('You', 'Only dust under the rug now.');
    }
  } else if (spot.id === 'shelf') {
    if (!state.hasOil) {
      state.hasOil = true;
      playPickup();
      say('You', 'You take the oil can. It sloshes — still half full.');
    } else {
      say('You', 'The shelf is bare now.');
    }
  } else if (spot.id === 'maro') {
    say('Maro, the keeper', maroLine(state));
  }
  state.selected = null;
  refreshInventory();
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * 1280,
    y: ((event.clientY - rect.top) / rect.height) * 720,
  };
}

canvas.addEventListener('mousemove', (event) => {
  const { x, y } = canvasPoint(event);
  hovered = hotspotAt(x, y);
  if (hovered && !state.over) {
    canvas.style.cursor = 'pointer';
    tooltip.textContent = hovered.name;
    tooltip.style.left = `${event.clientX - canvas.getBoundingClientRect().left}px`;
    tooltip.style.top = `${event.clientY - canvas.getBoundingClientRect().top}px`;
    tooltip.classList.remove('hidden');
  } else {
    canvas.style.cursor = 'default';
    tooltip.classList.add('hidden');
  }
});

canvas.addEventListener('mouseleave', () => {
  hovered = null;
  tooltip.classList.add('hidden');
});

canvas.addEventListener('click', (event) => {
  if (state.over) return;
  const { x, y } = canvasPoint(event);
  const spot = hotspotAt(x, y);
  if (spot) useOn(spot);
});

document.addEventListener('keydown', (event) => {
  if (state.over) return;
  const items = [];
  if (state.hasKey) items.push('key');
  if (state.hasOil) items.push('oil');
  if (state.hasMatches) items.push('matches');
  const n = Number(event.key);
  if (n >= 1 && n <= items.length) {
    state.selected = state.selected === items[n - 1] ? null : items[n - 1];
    refreshInventory();
  } else if (event.key === 'Escape') {
    state.selected = null;
    refreshInventory();
  }
});

document.getElementById('again').addEventListener('click', () => {
  window.location.search = '';
});

// The storm timer: five minutes, then the night wins.
setInterval(() => {
  if (state.over) return;
  state.elapsed++;
  const left = Math.max(0, STORM_SECONDS - state.elapsed);
  stormTimeEl.textContent = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  if (left <= 0) {
    sayNow('Maro, the keeper', 'Too late — the storm is here.');
    endGame(false);
  }
}, 1000);

function loop(time) {
  paintScene(ctx, state, time);
  drawMaro(ctx, state, time);
  if (hovered && !state.over) drawHoverGlow(ctx, hovered, time);
  requestAnimationFrame(loop);
}

refreshInventory();
if (shot === 'mid' || shot === 'win') {
  sayNow('Maro, the keeper', maroLine(state));
} else {
  say('Maro, the keeper', maroLine(state));
}
requestAnimationFrame(loop);
