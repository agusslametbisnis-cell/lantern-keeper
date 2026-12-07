// audio.js — tiny sounds made with the Web Audio API, so the game
// needs no sound files. A soft chime on pickup, a click on use, a
// warm chord when the beacon is lit.

let audioCtx = null;

function ctx() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function tone(freq, start, length, type = 'sine', volume = 0.12) {
  const ac = ctx();
  if (!ac) return;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, ac.currentTime + start);
  gain.gain.linearRampToValueAtTime(volume, ac.currentTime + start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + start + length);
  osc.connect(gain);
  gain.connect(ac.destination);
  osc.start(ac.currentTime + start);
  osc.stop(ac.currentTime + start + length + 0.05);
}

export function playPickup() {
  tone(660, 0, 0.18);
  tone(880, 0.09, 0.22);
}

export function playUse() {
  tone(440, 0, 0.12, 'triangle');
  tone(550, 0.08, 0.16, 'triangle');
}

export function playWrong() {
  tone(180, 0, 0.2, 'sawtooth', 0.05);
}

export function playWin() {
  [523, 659, 784, 1046].forEach((f, i) => tone(f, i * 0.13, 0.5));
}
