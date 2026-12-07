// character.js — Maro, the lighthouse keeper. A short, round man in
// a yellow oilskin coat and a flat cap, drawn so he reads by his
// silhouette alone. He bobs gently as he breathes.

export function drawMaro(ctx, state, time) {
  const x = 480;
  const ground = 560;
  const bob = Math.sin(time / 600) * 3;
  const y = ground + bob;

  // Shadow.
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath();
  ctx.ellipse(x, ground + 4, 52, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Coat: a round yellow oilskin.
  ctx.fillStyle = '#d9a521';
  ctx.beginPath();
  ctx.moveTo(x - 46, y);
  ctx.quadraticCurveTo(x - 52, y - 92, x - 20, y - 104);
  ctx.lineTo(x + 20, y - 104);
  ctx.quadraticCurveTo(x + 52, y - 92, x + 46, y);
  ctx.closePath();
  ctx.fill();
  // Coat buttons.
  ctx.fillStyle = '#7a5c10';
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.arc(x, y - 84 + i * 22, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Arms.
  ctx.strokeStyle = '#d9a521';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - 40, y - 88);
  ctx.lineTo(x - 58, y - 42);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x + 40, y - 88);
  ctx.lineTo(x + 52, y - 48);
  ctx.stroke();
  // Head.
  ctx.fillStyle = '#e8b98a';
  ctx.beginPath();
  ctx.arc(x, y - 128, 26, 0, Math.PI * 2);
  ctx.fill();
  // Grey beard.
  ctx.fillStyle = '#d8d8d8';
  ctx.beginPath();
  ctx.arc(x, y - 112, 20, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.closePath();
  ctx.fill();
  // Eyes: he blinks every few seconds.
  const blink = Math.sin(time / 2400) > 0.96;
  ctx.fillStyle = '#241a10';
  if (blink) {
    ctx.fillRect(x - 12, y - 132, 8, 2);
    ctx.fillRect(x + 4, y - 132, 8, 2);
  } else {
    ctx.beginPath();
    ctx.arc(x - 8, y - 132, 3, 0, Math.PI * 2);
    ctx.arc(x + 8, y - 132, 3, 0, Math.PI * 2);
    ctx.fill();
  }
  // Flat cap.
  ctx.fillStyle = '#3a4a3a';
  ctx.beginPath();
  ctx.arc(x, y - 146, 26, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(x - 28, y - 148, 56, 6);
  // Boots.
  ctx.fillStyle = '#3a2412';
  ctx.fillRect(x - 34, y - 10, 22, 12);
  ctx.fillRect(x + 12, y - 10, 22, 12);

  // When the beacon is lit, he raises one arm in cheer.
  if (state.lanternLit) {
    ctx.strokeStyle = '#d9a521';
    ctx.lineWidth = 14;
    ctx.beginPath();
    ctx.moveTo(x + 40, y - 88);
    ctx.lineTo(x + 78, y - 150);
    ctx.stroke();
  }
}
