// dialogue.js — the dialogue box under the scene. Lines appear with
// a typewriter effect so the scene reads like a storybook.

const lineEl = document.getElementById('line');
const speakerEl = document.getElementById('speaker');
let timer = null;

export function say(speaker, text) {
  speakerEl.textContent = speaker;
  if (timer) clearInterval(timer);
  lineEl.textContent = '';
  let i = 0;
  timer = setInterval(() => {
    i += 2;
    lineEl.textContent = text.slice(0, i);
    if (i >= text.length) {
      clearInterval(timer);
      timer = null;
    }
  }, 18);
}

export function sayNow(speaker, text) {
  if (timer) {
    clearInterval(timer);
    timer = null;
  }
  speakerEl.textContent = speaker;
  lineEl.textContent = text;
}
