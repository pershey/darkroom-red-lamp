// Look around (hold Space, and for the first seconds of a new game): a brass plate on every lock and every clue,
// so you can see at a glance what is locked, what is open and where the room is telling you something.
import { ROOM_W, DIAL, DRAWER, KEYPAD, CALENDAR, TRAYS, SHELF, CABINET } from '../room/layout.js';
import { BRASS, brassPlate, paintPadlock } from './brassPanel.js';

// Each plate hangs just under its thing, centred on (cx, y).
function tagsFor(s) {
  const lockTag = (n, name, open) => ({ text: `${n} · ${name}`, state: open ? 'open' : 'shut' });
  const dial = s.cabinetOpen ? { x: CABINET.x + CABINET.w + 4, y: CABINET.y + CABINET.h / 2 + 36 } : { x: DIAL.x, y: DIAL.y + DIAL.r * 1.1 + 6 };
  const tags = [
    { ...lockTag(1, 'DIAL', s.cabinetOpen), cx: dial.x, y: dial.y },
    { ...lockTag(2, 'KEY', s.drawerOpen), cx: DRAWER.x + DRAWER.w / 2, y: DRAWER.y + DRAWER.h + 4 },
    { ...lockTag(3, 'KEYPAD', s.doorOpen), cx: KEYPAD.x + KEYPAD.w / 2, y: KEYPAD.y + KEYPAD.h + 6 },
    { text: 'PENCIL RINGS', state: 'clue', cx: CALENDAR.x + CALENDAR.w / 2, y: CALENDAR.y + CALENDAR.h + 4 },
    { text: 'NUMBERED BOTTLES', state: 'clue', cx: SHELF.x + SHELF.w / 2, y: SHELF.y + 16 },
  ];
  if (s.keyInBath) tags.push({ text: 'WHAT LIES BELOW?', state: 'clue', cx: TRAYS[1].x + TRAYS[1].w / 2, y: TRAYS[1].y - 32 });
  return tags;
}

export function paintLookAround(ctx, s, alpha) {
  if (alpha <= 0 || s.closeup || s.doorOpen) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `bold 12px ${BRASS.serif}`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  for (const t of tagsFor(s)) {
    const lock = t.state !== 'clue';
    const w = ctx.measureText(t.text).width + (lock ? 40 : 24);
    const h = 24;
    t.tx = Math.max(6, Math.min(ROOM_W - w - 6, t.cx - w / 2));
    t.ty = t.y;
    brassPlate(ctx, t.tx, t.ty, w, h, { r: 5 });
    if (lock) {
      paintPadlock(ctx, t.tx + 15, t.ty + 14, 16, t.state === 'open');
      ctx.fillStyle = BRASS.text;
      ctx.fillText(t.text, t.tx + 30, t.ty + h / 2 + 1);
    } else {
      ctx.fillStyle = BRASS.gold;
      ctx.fillText(t.text, t.tx + 12, t.ty + h / 2 + 1);
    }
  }
  ctx.restore();
}

// Plates show while Space is held, and fade out over the first seconds of a fresh game.
export function lookAroundAlpha(s, held, clock) {
  if (held || s.showTags) return 1;
  const since = clock - s.startedAt;
  if (since < 6) return 1;
  if (since < 7) return 7 - since;
  return 0;
}
