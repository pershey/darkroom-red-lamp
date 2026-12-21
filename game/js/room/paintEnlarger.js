// The enlarger on the bench: column, lamp head, film carrier and the easel the paper lies on.
import { ENLARGER, EASEL } from './layout.js';

export function paintEnlarger(ctx, s) {
  const { x, y, w } = ENLARGER;
  const colX = x + 24;
  // baseboard
  ctx.fillStyle = '#26282a';
  ctx.fillRect(x, EASEL.y + 18, w, 12);
  // column
  ctx.fillStyle = '#3d4246';
  ctx.fillRect(colX, y + 6, 14, EASEL.y + 18 - y - 6);
  ctx.fillStyle = '#62686d';
  ctx.fillRect(colX + 2, y + 6, 3, EASEL.y + 12 - y);
  // head
  const hx = x + 46;
  const hy = y + 26;
  const g = ctx.createLinearGradient(hx, 0, hx + 110, 0);
  g.addColorStop(0, '#2d3134');
  g.addColorStop(0.6, '#4b5156');
  g.addColorStop(1, '#25282b');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(hx + 20, hy); ctx.lineTo(hx + 90, hy); ctx.lineTo(hx + 110, hy + 60); ctx.lineTo(hx, hy + 60);
  ctx.fill();
  ctx.fillStyle = '#1b1d1f';
  ctx.fillRect(hx + 30, hy - 16, 50, 18); // lamp house vent
  // arm to column
  ctx.fillStyle = '#3a3f43';
  ctx.fillRect(colX, hy + 20, hx - colX + 4, 12);
  // film carrier slot
  ctx.fillStyle = s.carrier ? '#6d5233' : '#121314';
  ctx.fillRect(hx + 6, hy + 60, 98, 10);
  if (s.carrier) {
    ctx.fillStyle = '#c9a56a';
    for (let i = 0; i < 9; i++) ctx.fillRect(hx + 10 + i * 10, hy + 61, 4, 3);
  }
  // bellows and lens
  ctx.fillStyle = '#1a1a1a';
  for (let i = 0; i < 4; i++) ctx.fillRect(hx + 28 + i * 2, hy + 70 + i * 9, 54 - i * 4, 8);
  ctx.fillStyle = '#0e0f10';
  ctx.fillRect(hx + 40, hy + 106, 30, 22);
  ctx.fillStyle = '#5c6a78';
  ctx.beginPath();
  ctx.ellipse(hx + 55, hy + 128, 13, 4, 0, 0, Math.PI * 2);
  ctx.fill();

  // easel with its masking blades
  ctx.fillStyle = '#c9c4b2';
  ctx.fillRect(EASEL.x, EASEL.y, EASEL.w, EASEL.h);
  ctx.fillStyle = '#e9e4d0';
  ctx.fillRect(EASEL.x + 8, EASEL.y + 3, EASEL.w - 16, EASEL.h - 8);
  if (s.easel) {
    ctx.fillStyle = '#f7f3e8';
    ctx.fillRect(EASEL.x + 22, EASEL.y + 4, EASEL.w - 44, EASEL.h - 10);
  }
  ctx.fillStyle = '#2c2e30';
  ctx.fillRect(EASEL.x, EASEL.y, EASEL.w, 4);
  ctx.fillRect(EASEL.x, EASEL.y, 6, EASEL.h);

  // the timer box beside it with its red button
  ctx.fillStyle = '#1e2022';
  ctx.fillRect(x + w - 30, y + 150, 34, 46);
  ctx.fillStyle = '#c23a2a';
  ctx.beginPath();
  ctx.arc(x + w - 13, y + 184, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#d8d0b8';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.fillText(s.exposing > 0 ? String(Math.ceil(s.exposing * 2.7)).padStart(2, '0') : '08', x + w - 13, y + 166);
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(x + w - 13, y + 196); ctx.quadraticCurveTo(x + w + 10, y + 240, x + w - 20, EASEL.y + 24);
  ctx.stroke();
}

// The lamp's beam while the sheet is exposed. Drawn after the room light, since it is its own white light.
export function paintExposureBeam(ctx, s) {
  if (s.exposing <= 0) return;
  const { x, y } = ENLARGER;
  const hx = x + 46;
  const hy = y + 26;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const bg = ctx.createLinearGradient(0, hy + 128, 0, EASEL.y);
  bg.addColorStop(0, 'rgba(255,250,225,0.9)');
  bg.addColorStop(1, 'rgba(255,250,225,0.3)');
  ctx.fillStyle = bg;
  ctx.beginPath();
  ctx.moveTo(hx + 44, hy + 130); ctx.lineTo(hx + 66, hy + 130);
  ctx.lineTo(EASEL.x + EASEL.w - 14, EASEL.y + 6); ctx.lineTo(EASEL.x + 14, EASEL.y + 6);
  ctx.fill();
  ctx.restore();
}
