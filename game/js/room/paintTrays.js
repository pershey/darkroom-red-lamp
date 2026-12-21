// The three chemistry trays: developer, stop bath, fixer. The brass key lies at the bottom of the stop bath,
// and the sheet being processed floats in whichever tray holds it.
import { TRAYS } from './layout.js';
import { paintPrintPhoto } from '../darkroom/printPhoto.js';

export function trayLiquid(t) {
  return { x: t.x + 10, y: t.y + 4, w: t.w - 20, h: 24 };
}

// The sheet rocking in its tray, the image coming up as it develops.
export function paintFloatingSheet(ctx, s, t, time) {
  const L = trayLiquid(t);
  const sx = L.x + 14;
  const sw = L.w - 28;
  ctx.save();
  ctx.translate(sx + sw / 2, L.y + L.h / 2);
  ctx.rotate(Math.sin(time * 2) * 0.03);
  ctx.fillStyle = '#f4f0e6';
  ctx.fillRect(-sw / 2, -11, sw, 22);
  ctx.translate(-sw / 2 + 3, -9);
  paintPrintPhoto(ctx, sw - 6, 18, s.sheet.developed);
  ctx.restore();
}

export function paintTrays(ctx, s, time) {
  for (const t of TRAYS) {
    // tray body in perspective
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.fillRect(t.x + 6, t.y + 34, t.w, 6);
    ctx.fillStyle = '#d9d5c9';
    ctx.beginPath();
    ctx.moveTo(t.x + 6, t.y); ctx.lineTo(t.x + t.w - 6, t.y);
    ctx.lineTo(t.x + t.w, t.y + 36); ctx.lineTo(t.x, t.y + 36);
    ctx.fill();
    ctx.fillStyle = '#b5b0a3';
    ctx.fillRect(t.x, t.y + 30, t.w, 8);
    // liquid with a slow ripple
    const L = trayLiquid(t);
    const [r, g, b] = t.liquid;
    ctx.fillStyle = `rgb(${r},${g},${b})`;
    ctx.fillRect(L.x, L.y, L.w, L.h);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 3; i++) {
      const yy = L.y + 5 + i * 7 + Math.sin(time * 1.3 + i + t.x) * 1.2;
      ctx.beginPath();
      ctx.moveTo(L.x + 6, yy);
      ctx.quadraticCurveTo(L.x + L.w / 2, yy + Math.sin(time + i) * 2, L.x + L.w - 6, yy);
      ctx.stroke();
    }
    if (t.id === 'stop' && s.keyInBath) {
      ctx.save();
      ctx.translate(L.x + L.w * 0.62, L.y + 13);
      ctx.rotate(-0.25);
      ctx.strokeStyle = '#7a5410';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(-10, 0, 5, 0, Math.PI * 2);
      ctx.moveTo(-5, 0); ctx.lineTo(14, 0); ctx.moveTo(9, 0); ctx.lineTo(9, 5);
      ctx.stroke();
      ctx.restore();
    }
    if (s.sheet && s.sheet.tray === t.id) paintFloatingSheet(ctx, s, t, time);
    // label card
    ctx.fillStyle = '#efe7cf';
    ctx.fillRect(t.x + 18, t.y + 40, t.w - 36, 16);
    ctx.fillStyle = '#2a2622';
    ctx.font = 'bold 11px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(t.label, t.x + t.w / 2, t.y + 48);
  }
}
