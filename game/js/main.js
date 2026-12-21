// Boots the darkroom: one canvas, the room painted each frame, then lit, then the HUD on top.
import { ROOM_W, ROOM_H, VIEW_H, hotspotAt } from './room/layout.js';
import { freshRoom, progress } from './core/roomState.js';
import { actOn, toggleLight } from './core/roomActions.js';
import { paintWall } from './room/paintWall.js';
import { paintCabinet } from './room/paintCabinet.js';
import { paintCalendar } from './room/paintCalendar.js';
import { paintBench } from './room/paintBench.js';
import { paintEnlarger, paintExposureBeam } from './room/paintEnlarger.js';
import { paintTrays } from './room/paintTrays.js';
import { paintShelf } from './room/paintShelf.js';
import { paintDoor } from './room/paintDoor.js';
import { paintDryingLine } from './room/paintDryingLine.js';
import { applyRoomLight } from './light/roomLight.js';
import { paintCloseup, paintCloseupCaption, insidePanel } from './ui/closeups.js';
import { paintRoomHud, paintHoverOutline } from './ui/roomHud.js';
import { paintInventoryBar, slotAt, inside, HINT_LAMP, LIGHT_BADGE } from './inventory/inventoryBar.js';
import { wheelAt, turnWheel } from './locks/cabinetDial.js';
import { padKeyAt, pressKey } from './locks/doorKeypad.js';
import { tickEnlarger } from './darkroom/enlarger.js';
import { tickChemistry } from './darkroom/chemistry.js';
import { isStalled, askHint } from './hints/stallHint.js';
import { paintDebrief } from './ending/escapeDebrief.js';
import { setUpShot, SHOT_TIME } from './shots/shotScenes.js';
import { wakeAudio, sfx } from './audio/darkroomSounds.js';
import { HOTSPOTS } from './room/layout.js';

const params = new URLSearchParams(location.search);
const shot = params.get('shot');

const canvas = document.getElementById('room');
const ctx = canvas.getContext('2d');
const scene = document.createElement('canvas');
scene.width = ROOM_W;
scene.height = ROOM_H;
const sctx = scene.getContext('2d');

let s = freshRoom(0);
let clock = 0;
let mouse = { x: -1, y: -1 };
let scale = 1;

if (shot) {
  setUpShot(s, shot);
  clock = SHOT_TIME;
  progress(s, s.lastProgressAt);
}

function fit() {
  const dpr = shot ? 1 : window.devicePixelRatio || 1;
  const vw = shot ? ROOM_W : window.innerWidth;
  const vh = shot ? VIEW_H : window.innerHeight;
  scale = Math.min(vw / ROOM_W, vh / VIEW_H);
  canvas.style.width = `${Math.floor(ROOM_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
  canvas.width = Math.floor(ROOM_W * scale * dpr);
  canvas.height = Math.floor(VIEW_H * scale * dpr);
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
}
window.addEventListener('resize', fit);
fit();

function toRoom(ev) {
  const r = canvas.getBoundingClientRect();
  return { x: ((ev.clientX - r.left) / r.width) * ROOM_W, y: ((ev.clientY - r.top) / r.height) * VIEW_H };
}

function hoverSpot() {
  if (shot && s.hover) {
    const h = HOTSPOTS.find((x) => x.id === s.hover);
    return { ...h, mx: h.x + h.w * 0.6, my: h.y + 4 };
  }
  if (s.closeup || s.doorOpen || mouse.y >= ROOM_H) return null;
  const h = hotspotAt(mouse.x, mouse.y);
  return h ? { ...h, mx: mouse.x, my: mouse.y } : null;
}

function render() {
  const hover = hoverSpot();
  paintWall(sctx);
  paintDryingLine(sctx, clock);
  paintCalendar(sctx);
  paintShelf(sctx);
  paintCabinet(sctx, s);
  paintDoor(sctx, s, clock);
  paintBench(sctx, s);
  paintEnlarger(sctx, s);
  paintTrays(sctx, s, clock);
  paintCloseup(sctx, s, clock);
  applyRoomLight(sctx, s, clock);
  paintExposureBeam(sctx, s);
  if (s.fogFlash && clock - s.fogFlash < 0.6) {
    sctx.fillStyle = `rgba(255,255,250,${0.5 * (1 - (clock - s.fogFlash) / 0.6)})`;
    sctx.fillRect(0, 0, ROOM_W, ROOM_H);
  }
  ctx.drawImage(scene, 0, 0);
  paintHoverOutline(ctx, hover);
  paintCloseupCaption(ctx, s);
  paintRoomHud(ctx, s, hover, clock);
  paintInventoryBar(ctx, s, isStalled(s, clock), clock);
  paintDebrief(ctx, s, clock);
}

// The room's clock runs on real time: the lamp, the developer and the fixer keep going even while the tab is hidden.
let last = performance.now();
function step() {
  const t = performance.now();
  let dt = (t - last) / 1000;
  last = t;
  while (dt > 0) {
    const d = Math.min(0.1, dt);
    dt -= d;
    clock += d;
    tickEnlarger(s, d, clock);
    tickChemistry(s, d, clock);
  }
}

function frame() {
  if (!shot) step();
  render();
  requestAnimationFrame(frame);
}

canvas.addEventListener('mousemove', (ev) => {
  mouse = toRoom(ev);
});

canvas.addEventListener('mousedown', (ev) => {
  wakeAudio();
  const p = toRoom(ev);
  if (ev.button === 2) { s.selected = null; s.closeup = null; return; }
  if (s.doorOpen) return;
  if (p.y >= ROOM_H) { clickBar(p); return; }
  if (s.closeup) { clickCloseup(p); return; }
  const h = hotspotAt(p.x, p.y);
  if (h) actOn(s, h.id, clock);
  // an item is used once per click: after it, the hand is empty again
  s.selected = null;
});
canvas.addEventListener('contextmenu', (ev) => ev.preventDefault());

canvas.addEventListener('wheel', (ev) => {
  if (s.closeup !== 'dial') return;
  ev.preventDefault();
  const p = toRoom(ev);
  const w = wheelAt(p.x, p.y);
  if (w) turnWheel(s, w.wheel, ev.deltaY < 0 ? 1 : -1, clock);
}, { passive: false });

function clickBar(p) {
  if (inside(HINT_LAMP, p.x, p.y)) { askHint(s, clock); return; }
  if (inside(LIGHT_BADGE, p.x, p.y)) { toggleLight(s, clock); return; }
  const id = slotAt(s, p.x, p.y);
  if (!id) { s.selected = null; return; }
  s.selected = s.selected === id ? null : id;
  sfx.pick();
  if (id === 'print' && s.selected) { s.closeup = 'print'; s.selected = null; }
}

function clickCloseup(p) {
  if (!insidePanel(s, p.x, p.y)) { s.closeup = null; return; }
  if (s.closeup === 'dial') {
    const w = wheelAt(p.x, p.y);
    if (w) turnWheel(s, w.wheel, w.dir, clock);
  } else if (s.closeup === 'keypad') {
    const k = padKeyAt(p.x, p.y);
    if (k) pressKey(s, k, clock);
  }
}

window.addEventListener('keydown', (ev) => {
  wakeAudio();
  const k = ev.key;
  if (s.doorOpen) {
    if (k === 'r' || k === 'R') { s = freshRoom(clock); progress(s, clock); }
    return;
  }
  if (k === 'Escape') { s.closeup = null; s.selected = null; return; }
  if (s.closeup === 'keypad') {
    if (/^[0-9]$/.test(k)) { pressKey(s, k, clock); return; }
    if (k === 'Enter') { pressKey(s, 'E', clock); return; }
    if (k === 'Backspace') { s.keypad = s.keypad.slice(0, -1); return; }
  }
  if (s.closeup === 'dial' && /^[1-3]$/.test(k)) { turnWheel(s, Number(k) - 1, 1, clock); return; }
  if (k === 'l' || k === 'L') { toggleLight(s, clock); return; }
  if (k === 'h' || k === 'H') { askHint(s, clock); return; }
  if (/^[1-8]$/.test(k)) {
    const id = s.inventory[Number(k) - 1];
    if (id) s.selected = s.selected === id ? null : id;
  }
});

// A read-only look at the room's state, for the play-test script.
window.__darkroom = { state: () => s, clock: () => clock };

if (shot) {
  render();
  requestAnimationFrame(() => {
    render();
    window.__shotReady = true;
  });
} else {
  progress(s, 0);
  requestAnimationFrame(frame);
  setInterval(step, 250);
}
