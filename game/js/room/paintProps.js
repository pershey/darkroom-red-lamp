// The things a working darkroom gathers that no lock needs: a timer clock, a rubber mat, the waste bin of
// failed test strips, chemical jugs, boxes of stock. Painted before the light, so the light falls on them too.
// paintLitAccents runs after the light: what glows or gleams on its own (luminous hands, the lock lamps, brass).
import { CABINET, DRAWER, DIAL, KEYPAD, BENCH } from './layout.js';
import { paintDialLock } from './paintCabinet.js';

export const CLOCK = { x: 140, y: 102, r: 34 };

export function paintProps(ctx, s) {
  paintTimerClockFace(ctx);
  paintFloorMat(ctx);
  paintWasteBin(ctx);
  paintCarboys(ctx);
  paintStockBoxes(ctx);
  if (s.cabinetOpen) paintCabinetStock(ctx);
}

function paintTimerClockFace(ctx) {
  const { x, y, r } = CLOCK;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.arc(x + 4, y + 5, r + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1b1d1f';
  ctx.beginPath();
  ctx.arc(x, y, r + 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e9e4d6';
  ctx.beginPath();
  ctx.arc(x, y, r - 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#26221c';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    ctx.fillRect(x + Math.sin(a) * (r - 8) - 1.5, y - Math.cos(a) * (r - 8) - 1.5, 3, 3);
  }
  ctx.font = 'bold 8px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('DARKROOM', x, y + r * 0.42);
}

function paintFloorMat(ctx) {
  const y0 = 626, y1 = 700;
  ctx.fillStyle = '#1c1b1a';
  ctx.beginPath();
  ctx.moveTo(BENCH.x + 70, y0); ctx.lineTo(BENCH.x + BENCH.w - 70, y0);
  ctx.lineTo(BENCH.x + BENCH.w - 30, y1); ctx.lineTo(BENCH.x + 30, y1);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#2d2b28';
  ctx.lineWidth = 3;
  for (let i = 1; i < 6; i++) {
    const t = i / 6;
    const y = y0 + (y1 - y0) * t;
    ctx.beginPath();
    ctx.moveTo(BENCH.x + 70 - 40 * t, y);
    ctx.lineTo(BENCH.x + BENCH.w - 70 + 40 * t, y);
    ctx.stroke();
  }
}

function paintWasteBin(ctx) {
  const x = 250, y = 596, w = 54, h = 76;
  ctx.fillStyle = '#3c4044';
  ctx.beginPath();
  ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.lineTo(x + w - 6, y + h); ctx.lineTo(x + 6, y + h);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#55595d';
  ctx.fillRect(x - 3, y - 4, w + 6, 6);
  // spoiled test strips spilling over the rim
  const strips = [[x + 8, y - 16, -0.4], [x + 22, y - 20, 0.2], [x + 36, y - 12, 0.6]];
  for (const [sx, sy, a] of strips) {
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(a);
    ctx.fillStyle = '#eeeae0';
    ctx.fillRect(-6, -8, 14, 22);
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(-6, 4, 14, 10);
    ctx.restore();
  }
}

function paintCarboys(ctx) {
  const jugs = [[912, 668, 30, 'DEV'], [956, 672, 26, 'FIX']];
  for (const [cx, base, r, label] of jugs) {
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(cx + 4, base, r + 4, 6, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8b6a3c';
    ctx.beginPath();
    ctx.roundRect(cx - r, base - r * 2.2, r * 2, r * 2.2, r * 0.5);
    ctx.fill();
    ctx.fillStyle = '#6d5230';
    ctx.fillRect(cx - r * 0.3, base - r * 2.6, r * 0.6, r * 0.45);
    ctx.fillStyle = '#e8dfc8';
    ctx.fillRect(cx - r * 0.7, base - r * 1.5, r * 1.4, r * 0.7);
    ctx.fillStyle = '#2a2016';
    ctx.font = `bold ${Math.round(r * 0.42)}px Georgia, serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, cx, base - r * 1.15);
  }
}

function paintStockBoxes(ctx) {
  const boxes = [[132, 640, 92, 40, '#5c4a36'], [146, 608, 70, 32, '#6b5640']];
  for (const [x, y, w, h, c] of boxes) {
    ctx.fillStyle = c;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(x, y, w, 3);
    ctx.fillStyle = '#e8dfc8';
    ctx.fillRect(x + w * 0.2, y + h * 0.35, w * 0.6, h * 0.3);
  }
}

function paintCabinetStock(ctx) {
  const { x, y } = CABINET;
  ctx.fillStyle = '#6b5640';
  ctx.fillRect(x + 92, y + 72, 72, 38);
  ctx.fillStyle = '#e8dfc8';
  ctx.fillRect(x + 104, y + 84, 48, 12);
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = '#2b2e31';
    ctx.fillRect(x + 128 + i * 16, y + 200, 12, 22);
    ctx.fillStyle = '#9aa0a4';
    ctx.fillRect(x + 128 + i * 16, y + 200, 12, 3);
  }
  ctx.fillStyle = '#7a5c34';
  ctx.beginPath();
  ctx.roundRect(x + 24, y + 398, 44, 58, 10);
  ctx.fill();
  ctx.fillStyle = '#e8dfc8';
  ctx.fillRect(x + 30, y + 418, 32, 14);
  ctx.fillStyle = '#5c4a36';
  ctx.fillRect(x + 96, y + 420, 80, 36);
}

// After the light: luminous hands, the lamps over the keypad that tell which locks are open, and the brass that
// matters catching what light there is.
export function paintLitAccents(ctx, s, time) {
  if (s.closeup) return;
  // the timer clock's hands glow green in the dark, as darkroom clocks do
  const { x, y, r } = CLOCK;
  const t = time + 3 * 60 + 12;
  ctx.save();
  ctx.strokeStyle = '#9dffb0';
  ctx.shadowColor = '#5dff86';
  ctx.shadowBlur = 6;
  ctx.lineCap = 'round';
  ctx.lineWidth = 3;
  const hand = (a, len) => {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.sin(a) * len, y - Math.cos(a) * len);
    ctx.stroke();
  };
  hand((t / 3600) * Math.PI * 2, r * 0.55);
  ctx.lineWidth = 2;
  hand((t / 60) * Math.PI * 2, r * 0.82);
  ctx.strokeStyle = '#ff8a6a';
  ctx.shadowColor = '#ff5a3a';
  ctx.lineWidth = 1.2;
  hand(t * Math.PI * 2 / 60, r * 0.86);
  ctx.restore();

  // three lamps over the keypad, one for each lock
  if (!s.closeup) {
    const open = [s.cabinetOpen, s.drawerOpen, s.doorOpen];
    ctx.save();
    ctx.fillStyle = '#14181b';
    ctx.fillRect(KEYPAD.x + 6, KEYPAD.y - 24, KEYPAD.w - 12, 18);
    open.forEach((o, i) => {
      const lx = KEYPAD.x + 18 + i * ((KEYPAD.w - 36) / 2);
      ctx.fillStyle = o ? '#7dff9a' : '#ff5a44';
      ctx.shadowColor = ctx.fillStyle;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.arc(lx, KEYPAD.y - 15, 4.5, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  // brass that matters: the dial lock and the drawer's keyhole plate
  if (!s.closeup) {
    ctx.save();
    ctx.globalAlpha = 0.85;
    if (s.cabinetOpen) paintDialLock(ctx, CABINET.x + CABINET.w + 4, CABINET.y + CABINET.h / 2, 28, s.dial, true);
    else paintDialLock(ctx, DIAL.x, DIAL.y, DIAL.r, s.dial, false);
    ctx.globalAlpha = 1;
    if (s.drawerOpen) { ctx.restore(); return; }
    const cx = DRAWER.x + DRAWER.w / 2, cy = DRAWER.y + DRAWER.h / 2;
    const g = ctx.createLinearGradient(cx - 16, cy - 16, cx + 16, cy + 16);
    g.addColorStop(0, '#f0c870');
    g.addColorStop(1, '#8a6420');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.roundRect(cx - 15, cy - 16, 30, 32, 6);
    ctx.fill();
    ctx.fillStyle = s.drawerOpen ? '#3a2a14' : '#120c06';
    ctx.beginPath();
    ctx.arc(cx, cy - 3, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(cx - 2, cy - 2, 4, 10);
    ctx.restore();
  }
}
