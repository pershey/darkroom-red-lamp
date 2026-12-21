// Lock 3, the final one: the four-digit keypad beside the door. The code is the shelf as the photograph shows it.
import { doorCode } from '../story/clueChain.js';
import { SAY } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from '../core/say.js';
import { progress } from '../core/roomState.js';
import { paintPrintPhoto } from '../darkroom/printPhoto.js';

export const PAD_VIEW = { x: 770, y: 116, w: 240, h: 380 };
// The close look at the door: the keypad on the right, and the print in your hand on the left once you have it.
export const DOOR_PANEL = { x: 240, y: 50, w: 820, h: 540 };
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'E'];

function keyRect(i) {
  const { x, y } = PAD_VIEW;
  const c = i % 3;
  const r = Math.floor(i / 3);
  return { x: x + 26 + c * 66, y: y + 110 + r * 64, w: 56, h: 52 };
}

export function padKeyAt(x, y) {
  for (let i = 0; i < KEYS.length; i++) {
    const k = keyRect(i);
    if (x >= k.x && x <= k.x + k.w && y >= k.y && y <= k.y + k.h) return KEYS[i];
  }
  return null;
}

export function pressKey(s, key, now) {
  if (s.doorOpen) return;
  s.pressed = { key, at: now };
  if (key === 'C') { s.keypad = ''; sfx.keyBeep(); return; }
  if (key === 'E') { checkCode(s, now); return; }
  if (s.keypad.length >= 4) return;
  s.keypad += key;
  sfx.keyBeep();
  if (s.keypad.length === 4) checkCode(s, now);
}

function checkCode(s, now) {
  if (s.keypad === doorCode()) {
    s.doorOpen = true;
    s.closeup = null;
    s.finishedAt = now;
    sfx.bolt();
    setTimeout(() => sfx.escape(), 500);
    say(s, SAY.keypadOpen, now);
    progress(s, now);
  } else {
    s.tries += 1;
    s.keypadError = now;
    sfx.keyWrong();
    say(s, SAY.keypadWrong, now);
    s.keypad = '';
  }
}

// The fixed print held up beside the keypad, a thumb on its corner.
function paintHeldPrint(ctx, x, y, w, h) {
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2);
  ctx.rotate(-0.035);
  ctx.translate(-w / 2, -h / 2);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.fillRect(10, 12, w, h);
  ctx.fillStyle = '#f4f0e6';
  ctx.fillRect(0, 0, w, h);
  ctx.translate(16, 16);
  paintPrintPhoto(ctx, w - 32, h - 70, 1);
  ctx.fillStyle = '#3a342a';
  ctx.font = 'italic 17px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('frame 4 - the shelf, the night I left', (w - 32) / 2, h - 52);
  ctx.restore();
  ctx.fillStyle = '#b07a5c';
  ctx.beginPath();
  ctx.ellipse(x + w - 20, y + h - 4, 22, 30, 0.6, 0, Math.PI * 2);
  ctx.fill();
}

export function paintKeypadCloseup(ctx, s, now) {
  const { x, y, w, h } = PAD_VIEW;
  const P = DOOR_PANEL;
  const wood = ctx.createLinearGradient(P.x, 0, P.x + P.w, 0);
  wood.addColorStop(0, '#3e2d22');
  wood.addColorStop(0.6, '#5c4433');
  wood.addColorStop(1, '#4a3628');
  ctx.fillStyle = wood;
  ctx.fillRect(P.x, P.y, P.w, P.h);
  ctx.strokeStyle = 'rgba(20,12,6,0.6)';
  ctx.lineWidth = 4;
  ctx.strokeRect(P.x + 30, P.y + 30, P.w * 0.55, P.h - 60);
  if (s.print) paintHeldPrint(ctx, P.x + 50, P.y + 70, 380, 330);
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.fillRect(x + 10, y + 12, w, h);
  ctx.fillStyle = '#2c2f31';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 14);
  ctx.fill();
  // display
  const err = s.keypadError && now - s.keypadError < 0.8;
  ctx.fillStyle = '#081509';
  ctx.fillRect(x + 22, y + 26, w - 44, 60);
  ctx.fillStyle = err ? '#ff5a4a' : '#7dff9a';
  ctx.font = 'bold 40px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(err ? 'ERR' : (s.keypad + '____').slice(0, 4).split('').join(' '), x + w / 2, y + 57);
  KEYS.forEach((k, i) => {
    const r = keyRect(i);
    const down = s.pressed && s.pressed.key === k && now - s.pressed.at < 0.12;
    ctx.fillStyle = down ? '#6d7276' : '#a7abae';
    ctx.fillRect(r.x, r.y + (down ? 3 : 0), r.w, r.h - 3);
    ctx.fillStyle = '#55595c';
    ctx.fillRect(r.x, r.y + r.h - 3, r.w, 3);
    ctx.fillStyle = k === 'E' ? '#1f7a3a' : k === 'C' ? '#9a2a1f' : '#1d1f21';
    ctx.font = 'bold 26px monospace';
    ctx.fillText(k === 'E' ? 'OK' : k, r.x + r.w / 2, r.y + r.h / 2 + (down ? 3 : 0));
  });
}
