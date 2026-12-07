// hotspots.js — the three usable hotspots of the scene, plus the
// keeper himself and the shelf. Each hotspot knows its shape, its
// name (shown under the cursor), and what happens when clicked.

export const HOTSPOTS = [
  {
    id: 'lantern',
    name: 'Old brass lantern',
    shape: { type: 'circle', x: 640, y: 250, r: 46 },
    hint: 'The lantern hangs dark by the door.',
  },
  {
    id: 'chest',
    name: 'Locked sea-chest',
    shape: { type: 'rect', x: 1060, y: 530, w: 150, h: 95 },
    hint: 'A sea-chest, locked tight, smelling of salt.',
  },
  {
    id: 'rug',
    name: 'Worn rug',
    shape: { type: 'rect', x: 90, y: 580, w: 190, h: 70 },
    hint: 'A rug, frayed at the edges. Something may hide under it.',
  },
  {
    id: 'shelf',
    name: 'Shelf with an oil can',
    shape: { type: 'rect', x: 180, y: 300, w: 110, h: 90 },
    hint: 'An oil can waits on the shelf.',
  },
  {
    id: 'maro',
    name: 'Maro, the keeper',
    shape: { type: 'circle', x: 480, y: 420, r: 70 },
    hint: 'Maro the keeper, watching the dark sea.',
  },
];

export function hotspotAt(x, y) {
  for (const spot of HOTSPOTS) {
    const s = spot.shape;
    if (s.type === 'circle') {
      const dx = x - s.x;
      const dy = y - s.y;
      if (dx * dx + dy * dy <= s.r * s.r) return spot;
    } else {
      if (x >= s.x && x <= s.x + s.w && y >= s.y && y <= s.y + s.h) return spot;
    }
  }
  return null;
}

// Draw the soft glow that marks a hotspot when the cursor rests on it.
export function drawHoverGlow(ctx, spot, time) {
  const pulse = 0.45 + 0.25 * Math.sin(time / 350);
  ctx.save();
  ctx.strokeStyle = `rgba(255, 217, 138, ${pulse})`;
  ctx.lineWidth = 3;
  ctx.setLineDash([10, 8]);
  const s = spot.shape;
  if (s.type === 'circle') {
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r + 6, 0, Math.PI * 2);
    ctx.stroke();
  } else {
    ctx.strokeRect(s.x - 6, s.y - 6, s.w + 12, s.h + 12);
  }
  ctx.restore();
}
