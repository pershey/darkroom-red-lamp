// Mouse and keyboard: clicks on the room, the close looks and the inventory strip, the dial's scroll wheel,
// and the keys (L light, H hint, J log, Space look around, 1-8 items, Esc step back, digits on the keypad, R to play again).
import { ROOM_W, ROOM_H, VIEW_H, hotspotAt } from '../room/layout.js';
import { freshRoom, progress } from './roomState.js';
import { actOn, toggleLight } from './roomActions.js';
import { insidePanel } from '../ui/closeups.js';
import { slotAt, inside, HINT_LAMP, LIGHT_BADGE } from '../inventory/inventoryBar.js';
import { wheelAt, turnWheel } from '../locks/cabinetDial.js';
import { padKeyAt, pressKey } from '../locks/doorKeypad.js';
import { askHint } from '../hints/stallHint.js';
import { wakeAudio, sfx } from '../audio/darkroomSounds.js';

export function toRoomPoint(canvas, ev) {
  const r = canvas.getBoundingClientRect();
  return { x: ((ev.clientX - r.left) / r.width) * ROOM_W, y: ((ev.clientY - r.top) / r.height) * VIEW_H };
}

export function listenToPlayer(canvas, game) {
  canvas.addEventListener('mousemove', (ev) => {
    game.mouse = toRoomPoint(canvas, ev);
  });

  canvas.addEventListener('mousedown', (ev) => {
    wakeAudio();
    const s = game.s;
    const p = toRoomPoint(canvas, ev);
    if (ev.button === 2) { s.selected = null; s.closeup = null; return; }
    if (s.doorOpen) return;
    if (p.y >= ROOM_H) { clickStrip(s, p, game.clock); return; }
    if (s.closeup) { clickCloseup(s, p, game.clock); return; }
    const h = hotspotAt(p.x, p.y);
    if (h) actOn(s, h.id, game.clock);
    // an item is used once per click: after it, the hand is empty again
    s.selected = null;
  });
  canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());

  canvas.addEventListener('wheel', (ev) => {
    if (game.s.closeup !== 'dial') return;
    ev.preventDefault();
    const p = toRoomPoint(canvas, ev);
    const w = wheelAt(p.x, p.y);
    if (w) turnWheel(game.s, w.wheel, ev.deltaY < 0 ? 1 : -1, game.clock);
  }, { passive: false });

  // Space held: look around, every lock and clue tagged
  window.addEventListener('keyup', (ev) => {
    if (ev.key === ' ') game.lookHeld = false;
  });
  window.addEventListener('keydown', (ev) => {
    wakeAudio();
    if (ev.key === ' ') { ev.preventDefault(); game.lookHeld = true; return; }
    pressRoomKey(game, ev.key);
  });
}

function clickStrip(s, p, now) {
  if (inside(HINT_LAMP, p.x, p.y)) { askHint(s, now); return; }
  if (inside(LIGHT_BADGE, p.x, p.y)) { toggleLight(s, now); return; }
  const id = slotAt(s, p.x, p.y);
  if (!id) { s.selected = null; return; }
  s.selected = s.selected === id ? null : id;
  sfx.pick();
  if (id === 'print' && s.selected) { s.closeup = 'print'; s.selected = null; }
}

function clickCloseup(s, p, now) {
  if (!insidePanel(s, p.x, p.y)) { s.closeup = null; return; }
  if (s.closeup === 'dial') {
    const w = wheelAt(p.x, p.y);
    if (w) turnWheel(s, w.wheel, w.dir, now);
  } else if (s.closeup === 'keypad') {
    const k = padKeyAt(p.x, p.y);
    if (k) pressKey(s, k, now);
  }
}

function pressRoomKey(game, k) {
  const s = game.s;
  const now = game.clock;
  if (s.doorOpen) {
    if (k === 'r' || k === 'R') { game.s = freshRoom(now); progress(game.s, now); }
    return;
  }
  if (k === 'Escape') { s.closeup = null; s.selected = null; return; }
  if (s.closeup === 'keypad') {
    if (/^[0-9]$/.test(k)) { pressKey(s, k, now); return; }
    if (k === 'Enter') { pressKey(s, 'E', now); return; }
    if (k === 'Backspace') { s.keypad = s.keypad.slice(0, -1); return; }
  }
  if (s.closeup === 'dial' && /^[1-3]$/.test(k)) { turnWheel(s, Number(k) - 1, 1, now); return; }
  if (k === 'l' || k === 'L') { toggleLight(s, now); return; }
  if (k === 'j' || k === 'J') { s.logHidden = !s.logHidden; return; }
  if (k === 'h' || k === 'H') { askHint(s, now); return; }
  if (/^[1-8]$/.test(k)) {
    const id = s.inventory[Number(k) - 1];
    if (id) s.selected = s.selected === id ? null : id;
  }
}
