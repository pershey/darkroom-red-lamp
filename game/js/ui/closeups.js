// Close looks at one thing: the dial, the keypad, the calendar, the shelf and the print.
// They are painted into the room before the light is applied, so they are lit like everything else.
import { ROOM_W, ROOM_H } from '../room/layout.js';
import { paintCalendarFace } from '../room/paintCalendar.js';
import { paintBottleRow } from '../room/paintShelf.js';
import { paintPrintPhoto } from '../darkroom/printPhoto.js';
import { paintDialCloseup, DIAL_VIEW } from '../locks/cabinetDial.js';
import { paintKeypadCloseup, DOOR_PANEL } from '../locks/doorKeypad.js';

export const PANELS = {
  dial: { x: DIAL_VIEW.cx - 300, y: DIAL_VIEW.cy - 250, w: 600, h: 470 },
  keypad: DOOR_PANEL,
  calendar: { x: 430, y: 40, w: 420, h: 560 },
  shelf: { x: 300, y: 150, w: 680, h: 330 },
  print: { x: 360, y: 70, w: 560, h: 500 },
};

export function insidePanel(s, x, y) {
  const p = PANELS[s.closeup];
  return p && x >= p.x && x <= p.x + p.w && y >= p.y && y <= p.y + p.h;
}

export function paintCloseup(ctx, s, now) {
  if (!s.closeup) return;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  ctx.fillRect(0, 0, ROOM_W, ROOM_H);
  const p = PANELS[s.closeup];
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(p.x + 14, p.y + 16, p.w, p.h);
  if (s.closeup === 'dial') paintDialCloseup(ctx, s);
  else if (s.closeup === 'keypad') paintKeypadCloseup(ctx, s, now);
  else if (s.closeup === 'calendar') {
    ctx.fillStyle = '#8d9488';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    paintCalendarFace(ctx, p.x + 20, p.y + 20, p.w - 40, p.h - 40);
  } else if (s.closeup === 'shelf') {
    ctx.fillStyle = '#a9b0a2';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.fillStyle = '#5c4a36';
    ctx.fillRect(p.x, p.y + p.h - 60, p.w, 22);
    paintBottleRow(ctx, p.x + 40, p.y + p.h - 60, p.w - 80, 2.6);
  } else if (s.closeup === 'print') {
    ctx.fillStyle = '#f4f0e6';
    ctx.fillRect(p.x, p.y, p.w, p.h);
    ctx.save();
    ctx.translate(p.x + 28, p.y + 28);
    paintPrintPhoto(ctx, p.w - 56, p.h - 110, 1);
    ctx.restore();
    ctx.fillStyle = '#3a342a';
    ctx.font = 'italic 22px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('Frame 4, the last roll - the shelf, the night I left.', p.x + p.w / 2, p.y + p.h - 48);
  }
}

// The caption under a close look, drawn after the light so it always reads.
export function paintCloseupCaption(ctx, s) {
  if (!s.closeup) return;
  const p = PANELS[s.closeup];
  const text = {
    dial: 'Click above or below a wheel (or scroll) to turn it.  Esc / click outside to step back.',
    keypad: 'Type the code or click the keys.  Esc / click outside to step back.',
    calendar: 'Esc / click outside to step back.',
    shelf: 'Four bottles. Esc / click outside to step back.',
    print: 'The fixed print.  Esc / click outside to step back.',
  }[s.closeup];
  ctx.fillStyle = 'rgba(10,8,8,0.75)';
  ctx.fillRect(p.x, p.y + p.h + 18, p.w, 28);
  ctx.fillStyle = '#e8dcc4';
  ctx.font = '14px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, p.x + p.w / 2, p.y + p.h + 32);
}
