// Look around (hold Space, and for the first seconds of a new game): a tag on every part of the room
// that matters, so you can see at a glance what is a lock, what is a clue and what still waits.
import { DIAL, DRAWER, KEYPAD, CALENDAR, TRAYS, SHELF, SWITCH, ENLARGER, CABINET } from '../room/layout.js';

function tagsFor(s) {
  const lockTag = (n, name, open) => ({ text: `LOCK ${n} · ${name}`, state: open ? 'open' : 'shut' });
  const dial = s.cabinetOpen ? { x: CABINET.x + CABINET.w + 4, y: CABINET.y + CABINET.h / 2 } : DIAL;
  return [
    { ...lockTag(1, 'CABINET DIAL', s.cabinetOpen), ax: dial.x, ay: dial.y, tx: 60, ty: 128 },
    { ...lockTag(2, 'DRAWER KEY', s.drawerOpen), ax: DRAWER.x + DRAWER.w / 2, ay: DRAWER.y + DRAWER.h / 2, tx: 470, ty: 640 },
    { ...lockTag(3, 'DOOR KEYPAD', s.doorOpen), ax: KEYPAD.x + KEYPAD.w / 2, ay: KEYPAD.y + KEYPAD.h / 2, tx: 1062, ty: 470 },
    { text: 'CLUE · PENCIL RINGS', state: 'clue', ax: CALENDAR.x + CALENDAR.w / 2, ay: CALENDAR.y + CALENDAR.h * 0.78, tx: 262, ty: 352 },
    { text: 'STOP BATH · WHAT LIES BELOW?', state: s.keyInBath ? 'clue' : 'done', ax: TRAYS[1].x + TRAYS[1].w / 2, ay: TRAYS[1].y + 14, tx: 700, ty: 404 },
    { text: 'SHELF · 4 NUMBERS', state: 'clue', ax: SHELF.x + SHELF.w / 2, ay: SHELF.y - 50, tx: 760, ty: 140 },
    { text: 'ENLARGER', state: 'tool', ax: ENLARGER.x + 100, ay: ENLARGER.y + 60, tx: 470, ty: 196 },
    { text: 'LIGHT · RED / WHITE', state: 'tool', ax: SWITCH.x + SWITCH.w / 2, ay: SWITCH.y + 10, tx: 1090, ty: 178 },
  ];
}

const COLORS = {
  open: ['#7dd88c', '#102a16'],
  shut: ['#ff7a5a', '#2c0f0a'],
  clue: ['#ffd27a', '#2a1f08'],
  done: ['#9a9a9a', '#1a1a1a'],
  tool: ['#d8d0c0', '#1c1a18'],
};

export function paintLookAround(ctx, s, alpha) {
  if (alpha <= 0 || s.closeup || s.doorOpen) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = 'bold 13px "Courier New", monospace';
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  for (const t of tagsFor(s)) {
    const [fg, bg] = COLORS[t.state];
    const w = ctx.measureText(t.text).width + 26;
    const h = 24;
    // leader line from the tag to the thing
    ctx.strokeStyle = fg;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(t.tx + w / 2, t.ty + h / 2);
    ctx.lineTo(t.ax, t.ay);
    ctx.stroke();
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.arc(t.ax, t.ay, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = bg;
    ctx.fillRect(t.tx, t.ty, w, h);
    ctx.strokeRect(t.tx, t.ty, w, h);
    ctx.fillStyle = fg;
    if (t.state === 'open' || t.state === 'shut') {
      ctx.beginPath();
      if (t.state === 'open') ctx.arc(t.tx + 11, t.ty + h / 2, 5, 0, Math.PI * 2);
      else ctx.rect(t.tx + 6, t.ty + h / 2 - 5, 10, 10);
      ctx.fill();
      ctx.fillText(t.text, t.tx + 20, t.ty + h / 2 + 1);
    } else ctx.fillText(t.text, t.tx + 10, t.ty + h / 2 + 1);
  }
  ctx.restore();
}

// Tags show while Space is held, and fade out over the first seconds of a fresh game.
export function lookAroundAlpha(s, held, clock) {
  if (held || s.showTags) return 1;
  const since = clock - s.startedAt;
  if (since < 6) return 1;
  if (since < 7) return 7 - since;
  return 0;
}
