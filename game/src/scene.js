// scene.js — paints the whole scene on the canvas: a dusk sky, the
// sea, the lighthouse, and the keeper's cottage porch. Everything is
// drawn in code, so the game needs no image files at all.

export function paintScene(ctx, state, time) {
  const W = 1280;
  const H = 720;
  paintSky(ctx, W, H, time);
  paintSea(ctx, W, time);
  paintLighthouse(ctx, state, time);
  paintCottage(ctx, state, time);
  paintChest(ctx, state);
  paintRug(ctx, state);
  paintLantern(ctx, state, time);
}

function paintSky(ctx, W, H, time) {
  const sky = ctx.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, '#241640');
  sky.addColorStop(0.55, '#7a3b5e');
  sky.addColorStop(0.85, '#c65d3b');
  sky.addColorStop(1, '#f2a65a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 400);
  // Stars fading in as dusk deepens.
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  const stars = [[80, 60], [200, 110], [330, 50], [470, 90], [600, 40], [760, 80], [900, 55], [1200, 90], [150, 170], [520, 150]];
  for (const [x, y] of stars) {
    ctx.globalAlpha = 0.4 + 0.4 * Math.sin(time / 700 + x);
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;
  // Low sun, half sunk into the sea.
  ctx.fillStyle = '#ffcf7d';
  ctx.beginPath();
  ctx.arc(1050, 385, 42, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 180, 90, 0.35)';
  ctx.beginPath();
  ctx.arc(1050, 385, 62, 0, Math.PI * 2);
  ctx.fill();
}

function paintSea(ctx, W, time) {
  ctx.fillStyle = '#1d2f52';
  ctx.fillRect(0, 380, W, 95);
  ctx.strokeStyle = 'rgba(242, 166, 90, 0.55)';
  ctx.lineWidth = 2;
  for (let row = 0; row < 3; row++) {
    const y = 398 + row * 22;
    ctx.beginPath();
    for (let x = 0; x <= W; x += 16) {
      const wave = Math.sin((x + time / 18 + row * 90) / 60) * 4;
      if (x === 0) ctx.moveTo(x, y + wave);
      else ctx.lineTo(x, y + wave);
    }
    ctx.stroke();
  }
}

function paintLighthouse(ctx, state, time) {
  // Rock and tower on the right horizon.
  ctx.fillStyle = '#2c2438';
  ctx.beginPath();
  ctx.moveTo(1060, 470);
  ctx.lineTo(1090, 380);
  ctx.lineTo(1210, 380);
  ctx.lineTo(1240, 470);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#e8dcc8';
  ctx.fillRect(1120, 180, 70, 200);
  ctx.fillStyle = '#a63d40';
  ctx.fillRect(1120, 220, 70, 26);
  ctx.fillRect(1120, 300, 70, 26);
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(1112, 150, 86, 34);
  ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#5a4a3a';
  ctx.fillRect(1122, 156, 66, 22);
  // The beam sweeps only once the beacon is lit.
  if (state.lanternLit) {
    const angle = Math.sin(time / 1400) * 0.5 - 0.35;
    ctx.save();
    ctx.translate(1155, 167);
    ctx.rotate(angle);
    const beam = ctx.createLinearGradient(0, 0, -420, 0);
    beam.addColorStop(0, 'rgba(255, 233, 168, 0.55)');
    beam.addColorStop(1, 'rgba(255, 233, 168, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.lineTo(-420, -70);
    ctx.lineTo(-420, 70);
    ctx.lineTo(0, 12);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
}

function paintCottage(ctx, state, time) {
  // Stone wall.
  ctx.fillStyle = '#6b5a4e';
  ctx.fillRect(120, 140, 580, 420);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for (let y = 170; y < 560; y += 42) {
    ctx.beginPath();
    ctx.moveTo(120, y);
    ctx.lineTo(700, y);
    ctx.stroke();
  }
  // Roof.
  ctx.fillStyle = '#4a2c2c';
  ctx.beginPath();
  ctx.moveTo(90, 150);
  ctx.lineTo(410, 60);
  ctx.lineTo(730, 150);
  ctx.closePath();
  ctx.fill();
  // Door.
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(580, 300, 100, 260);
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 3;
  ctx.strokeRect(580, 300, 100, 260);
  ctx.fillStyle = '#ffd98a';
  ctx.beginPath();
  ctx.arc(662, 440, 6, 0, Math.PI * 2);
  ctx.fill();
  // Window, warm from the inside.
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(196, 196, 128, 108);
  ctx.fillStyle = state.lanternLit ? '#ffe9a8' : '#ffb347';
  ctx.fillRect(204, 204, 112, 92);
  ctx.strokeStyle = '#2c2438';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(260, 204);
  ctx.lineTo(260, 296);
  ctx.moveTo(204, 250);
  ctx.lineTo(316, 250);
  ctx.stroke();
  // Porch floor.
  ctx.fillStyle = '#7a5c3d';
  ctx.fillRect(0, 560, 1280, 160);
  ctx.fillStyle = '#6b4e33';
  for (let x = 0; x < 1280; x += 90) ctx.fillRect(x, 560, 3, 160);
  // Shelf with the oil can (gone once the player takes it).
  ctx.fillStyle = '#4a2c2c';
  ctx.fillRect(176, 392, 120, 10);
  if (!state.hasOil) {
    ctx.fillStyle = '#c9a86a';
    ctx.fillRect(210, 340, 44, 52);
    ctx.fillStyle = '#8a6d3b';
    ctx.fillRect(222, 324, 18, 18);
    ctx.fillStyle = '#c9a86a';
    ctx.beginPath();
    ctx.moveTo(254, 352);
    ctx.lineTo(272, 336);
    ctx.lineTo(272, 352);
    ctx.closePath();
    ctx.fill();
  }
}

function paintChest(ctx, state) {
  const x = 1060;
  const y = 530;
  ctx.fillStyle = '#5a3a22';
  ctx.fillRect(x, y, 150, 95);
  ctx.fillStyle = '#7a4e2e';
  ctx.fillRect(x, y, 150, 34);
  ctx.strokeStyle = '#3a2412';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, 150, 95);
  ctx.fillStyle = '#ffd98a';
  if (state.chestOpen) {
    // Lid swung open on its back hinge, matches glowing inside.
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.45);
    ctx.fillStyle = '#7a4e2e';
    ctx.fillRect(0, -24, 150, 28);
    ctx.restore();
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(x + 55, y + 40, 40, 18);
  } else {
    ctx.fillRect(x + 66, y + 26, 18, 22);
  }
}

function paintRug(ctx, state) {
  const x = 90;
  const y = 580;
  ctx.fillStyle = state.hasKey ? '#7a2e3d' : '#8a2f42';
  ctx.fillRect(x, y, 190, 70);
  ctx.strokeStyle = '#ffd98a';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 8, y + 8, 174, 54);
  if (!state.hasKey) {
    // A corner lifted: something glints underneath.
    ctx.fillStyle = '#6b2433';
    ctx.beginPath();
    ctx.moveTo(x + 150, y + 70);
    ctx.lineTo(x + 190, y + 70);
    ctx.lineTo(x + 190, y + 34);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#ffd98a';
    ctx.beginPath();
    ctx.arc(x + 172, y + 58, 5, 0, Math.PI * 2);
    ctx.fill();
  }
}

function paintLantern(ctx, state, time) {
  const x = 640;
  const y = 250;
  // Hook and chain.
  ctx.strokeStyle = '#2c2438';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(x, 205);
  ctx.lineTo(x, 222);
  ctx.stroke();
  // Brass body.
  ctx.fillStyle = '#b08d3e';
  ctx.fillRect(x - 26, y - 18, 52, 62);
  ctx.fillStyle = '#2c2438';
  ctx.fillRect(x - 18, y - 8, 36, 42);
  // The flame: none, a faint wick, or a warm glow.
  if (state.lanternLit) {
    const flicker = 8 + 3 * Math.sin(time / 120);
    ctx.fillStyle = 'rgba(255, 220, 130, 0.35)';
    ctx.beginPath();
    ctx.arc(x, y + 14, 52 + flicker, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe9a8';
    ctx.beginPath();
    ctx.ellipse(x, y + 12, 10, 16 + flicker * 0.4, 0, 0, Math.PI * 2);
    ctx.fill();
  } else if (state.lanternOiled) {
    ctx.fillStyle = '#8a6d3b';
    ctx.fillRect(x - 3, y + 4, 6, 16);
  }
  ctx.fillStyle = '#b08d3e';
  ctx.fillRect(x - 30, y + 44, 60, 8);
}
