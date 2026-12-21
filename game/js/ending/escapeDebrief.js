// After the door: how you got out. Time, hints, sheets fogged and wrong codes give the print its grade.
import { ROOM_W, VIEW_H } from '../room/layout.js';

export function gradeOf(s) {
  const slips = s.hintsUsed * 2 + s.wasted + s.tries;
  if (slips === 0) return { name: 'EXHIBITION PRINT', note: 'No hint, no fogged sheet, no wrong code.' };
  if (slips <= 2) return { name: 'CLEAN PRINT', note: 'A slip or two, nothing the fixer could not save.' };
  if (slips <= 5) return { name: 'WORK PRINT', note: 'You got out. The room took its share of paper.' };
  return { name: 'TEST STRIP', note: 'Out at last - by trying more than reading.' };
}

function mmss(sec) {
  const m = Math.floor(sec / 60);
  const r = Math.floor(sec % 60);
  return `${m}:${String(r).padStart(2, '0')}`;
}

export function paintDebrief(ctx, s, now) {
  if (!s.doorOpen || s.finishedAt === null) return;
  const t = Math.min(1, (now - s.finishedAt - 1.2) / 1.2);
  if (t <= 0) return;
  ctx.save();
  ctx.globalAlpha = t;
  ctx.fillStyle = 'rgba(246,238,216,0.93)';
  ctx.fillRect(0, 0, ROOM_W, VIEW_H);
  ctx.fillStyle = '#2a241c';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = 'bold 54px Georgia, serif';
  ctx.fillText('You step out into the light.', ROOM_W / 2, 150);
  ctx.font = 'italic 22px Georgia, serif';
  ctx.fillStyle = '#6a5a44';
  ctx.fillText('The shelf remembered. So did you.', ROOM_W / 2, 205);
  const g = gradeOf(s);
  ctx.fillStyle = '#8a2a1c';
  ctx.font = 'bold 40px "Courier New", monospace';
  ctx.fillText(g.name, ROOM_W / 2, 300);
  ctx.fillStyle = '#4a4034';
  ctx.font = '18px Georgia, serif';
  ctx.fillText(g.note, ROOM_W / 2, 342);
  const rows = [
    ['Time in the darkroom', mmss((s.finishedAt - s.startedAt))],
    ['Locks opened', '3 of 3'],
    ['Hints taken', String(s.hintsUsed)],
    ['Sheets fogged by white light', String(s.wasted)],
    ['Wrong codes on the keypad', String(s.tries)],
  ];
  ctx.font = '20px "Courier New", monospace';
  rows.forEach(([k, v], i) => {
    const y = 410 + i * 40;
    ctx.fillStyle = '#3a3228';
    ctx.textAlign = 'left';
    ctx.fillText(k, ROOM_W / 2 - 300, y);
    ctx.textAlign = 'right';
    ctx.fillText(v, ROOM_W / 2 + 300, y);
    ctx.fillStyle = 'rgba(58,50,40,0.25)';
    ctx.fillRect(ROOM_W / 2 - 300, y + 18, 600, 1);
  });
  ctx.textAlign = 'center';
  ctx.fillStyle = '#8a7a60';
  ctx.font = '16px "Courier New", monospace';
  ctx.fillText('Press R to lock yourself in again.', ROOM_W / 2, 650);
  ctx.restore();
}
