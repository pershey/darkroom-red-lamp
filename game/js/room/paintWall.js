// The darkroom's shell: tiled walls stained by years of chemistry, a pipe, the linoleum floor.
import { ROOM_W, FLOOR_Y, ROOM_H } from './layout.js';

function noise(i) {
  const x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return x - Math.floor(x);
}

export function paintWall(ctx) {
  // plaster above the tiles
  const g = ctx.createLinearGradient(0, 0, 0, FLOOR_Y);
  g.addColorStop(0, '#8d9488');
  g.addColorStop(1, '#a9b0a2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, ROOM_W, FLOOR_Y);

  // tiles from 300 down
  const T = 34;
  for (let y = 300; y < FLOOR_Y; y += T) {
    for (let x = 0; x < ROOM_W; x += T) {
      const n = noise(x * 0.37 + y * 1.91);
      const v = 176 + Math.floor(n * 18);
      ctx.fillStyle = `rgb(${v - 14},${v},${v - 18})`;
      ctx.fillRect(x + 1, y + 1, T - 2, T - 2);
    }
  }
  ctx.fillStyle = 'rgba(40,44,36,0.35)';
  for (let y = 300; y < FLOOR_Y; y += T) ctx.fillRect(0, y, ROOM_W, 1.5);
  for (let x = 0; x < ROOM_W; x += T) ctx.fillRect(x, 300, 1.5, FLOOR_Y - 300);
  // dado rail
  ctx.fillStyle = '#5d6656';
  ctx.fillRect(0, 292, ROOM_W, 10);

  // chemical stains running down the tiles
  for (let i = 0; i < 26; i++) {
    const x = noise(i) * ROOM_W;
    const len = 30 + noise(i + 9) * 140;
    const sg = ctx.createLinearGradient(0, 302, 0, 302 + len);
    sg.addColorStop(0, 'rgba(110,92,40,0.32)');
    sg.addColorStop(1, 'rgba(110,92,40,0)');
    ctx.fillStyle = sg;
    ctx.fillRect(x, 302, 3 + noise(i + 3) * 6, len);
  }
  // damp blooms on the plaster
  for (let i = 0; i < 7; i++) {
    const x = noise(i + 40) * ROOM_W;
    const y = 30 + noise(i + 50) * 220;
    const r = 30 + noise(i + 60) * 70;
    const rg = ctx.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, 'rgba(70,72,58,0.28)');
    rg.addColorStop(1, 'rgba(70,72,58,0)');
    ctx.fillStyle = rg;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // a water pipe along the ceiling
  ctx.fillStyle = '#5a5f5a';
  ctx.fillRect(0, 18, ROOM_W, 14);
  ctx.fillStyle = '#7c827b';
  ctx.fillRect(0, 20, ROOM_W, 3);
  for (let x = 120; x < ROOM_W; x += 260) {
    ctx.fillStyle = '#474b46';
    ctx.fillRect(x, 14, 10, 22);
  }

  // floor: worn linoleum tiles running away from you to a point behind the bench
  const fg = ctx.createLinearGradient(0, FLOOR_Y, 0, ROOM_H);
  fg.addColorStop(0, '#3a3631');
  fg.addColorStop(1, '#5e574c');
  ctx.fillStyle = fg;
  ctx.fillRect(0, FLOOR_Y, ROOM_W, ROOM_H - FLOOR_Y);
  const vx = ROOM_W / 2;
  const vy = FLOOR_Y - 260;
  const rows = [];
  for (let k = 0, y = FLOOR_Y; y < ROOM_H; k++) { rows.push(y); y += 10 + k * 7; }
  rows.push(ROOM_H);
  for (let r = 0; r < rows.length - 1; r++) {
    for (let c = -12; c < 12; c++) {
      if ((r + c) % 2 === 0) continue;
      const x0a = vx + (c * 120) * (rows[r] - vy) / (ROOM_H - vy);
      const x1a = vx + ((c + 1) * 120) * (rows[r] - vy) / (ROOM_H - vy);
      const x0b = vx + (c * 120) * (rows[r + 1] - vy) / (ROOM_H - vy);
      const x1b = vx + ((c + 1) * 120) * (rows[r + 1] - vy) / (ROOM_H - vy);
      ctx.fillStyle = 'rgba(18,16,14,0.42)';
      ctx.beginPath();
      ctx.moveTo(x0a, rows[r]); ctx.lineTo(x1a, rows[r]); ctx.lineTo(x1b, rows[r + 1]); ctx.lineTo(x0b, rows[r + 1]);
      ctx.fill();
    }
  }
  // a pale stain where the trays drip
  const drip = ctx.createRadialGradient(800, 650, 10, 800, 650, 160);
  drip.addColorStop(0, 'rgba(150,140,90,0.25)');
  drip.addColorStop(1, 'rgba(150,140,90,0)');
  ctx.fillStyle = drip;
  ctx.fillRect(640, 560, 320, 156);
  ctx.fillStyle = '#2b2a27';
  ctx.fillRect(0, FLOOR_Y - 6, ROOM_W, 8);
}
