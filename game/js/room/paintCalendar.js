// The wall calendar: the clue hidden in plain sight. Every day is printed inside a pale blue ring;
// three of the rings are blue pencil instead. Pencil holds almost no red, so under the red
// safelight it turns black while the printed rings fade into the paper.
import { CALENDAR } from './layout.js';
import { MONTH, PENCIL_DAYS } from '../story/clueChain.js';

const PRINTED_RING = 'rgb(150,206,218)';
const PENCIL_RING = 'rgb(16,168,204)';

function wobble(i, k) {
  const x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453;
  return x - Math.floor(x) - 0.5;
}

export function paintCalendarFace(ctx, x, y, w, h) {
  ctx.save();
  ctx.fillStyle = '#efe6d2';
  ctx.fillRect(x, y, w, h);
  // the picture at the top: a printed harbour at dusk
  const ph = h * 0.34;
  const sky = ctx.createLinearGradient(0, y, 0, y + ph);
  sky.addColorStop(0, '#7d8fa8');
  sky.addColorStop(1, '#d9b28a');
  ctx.fillStyle = sky;
  ctx.fillRect(x + w * 0.06, y + h * 0.04, w * 0.88, ph);
  ctx.fillStyle = '#3a4656';
  ctx.fillRect(x + w * 0.06, y + h * 0.04 + ph * 0.72, w * 0.88, ph * 0.28);
  ctx.fillStyle = '#26303c';
  ctx.beginPath();
  ctx.moveTo(x + w * 0.3, y + h * 0.04 + ph * 0.72);
  ctx.lineTo(x + w * 0.36, y + h * 0.04 + ph * 0.25);
  ctx.lineTo(x + w * 0.4, y + h * 0.04 + ph * 0.72);
  ctx.fill();
  // month
  ctx.fillStyle = '#2c2a26';
  ctx.font = `bold ${Math.round(h * 0.06)}px Georgia, serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(MONTH.name, x + w / 2, y + h * 0.43);
  // grid of days
  const gx = x + w * 0.06;
  const gy = y + h * 0.5;
  const cw = (w * 0.88) / 7;
  const ch = (h * 0.47) / 5;
  const r = Math.min(cw, ch) * 0.42;
  ctx.lineWidth = Math.max(1.5, r * 0.26);
  for (let d = 1; d <= MONTH.days; d++) {
    const cell = d - 1 + MONTH.firstWeekday;
    const col = cell % 7;
    const row = Math.floor(cell / 7) % 5;
    const cx = gx + col * cw + cw / 2;
    const cy = gy + row * ch + ch / 2;
    const pencil = PENCIL_DAYS.includes(d);
    ctx.strokeStyle = pencil ? PENCIL_RING : PRINTED_RING;
    ctx.beginPath();
    if (pencil) {
      // a hand-drawn ring: slightly off-round, overlapping where it closes
      for (let a = 0; a <= Math.PI * 2.15; a += 0.2) {
        const rr = r * (1.02 + wobble(d, a) * 0.12);
        const px = cx + Math.cos(a - 1.2) * rr;
        const py = cy + Math.sin(a - 1.2) * rr;
        if (a === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
    } else {
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
    }
    ctx.stroke();
    ctx.fillStyle = col === 0 ? '#9a3a2a' : '#2c2a26';
    ctx.font = `${Math.round(r * 0.95)}px Georgia, serif`;
    ctx.fillText(String(d), cx, cy + r * 0.05);
  }
  ctx.restore();
}

export function paintCalendar(ctx) {
  const { x, y, w, h } = CALENDAR;
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(x + 6, y + 6, w, h);
  paintCalendarFace(ctx, x, y, w, h);
  // the nail
  ctx.fillStyle = '#333';
  ctx.beginPath();
  ctx.arc(x + w / 2, y - 6, 3, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x + w * 0.2, y); ctx.lineTo(x + w / 2, y - 6); ctx.lineTo(x + w * 0.8, y);
  ctx.stroke();
}
