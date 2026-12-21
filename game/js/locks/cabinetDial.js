// Lock 1: the cabinet's three-wheel dial. Wheels turn one notch per click or scroll, with a tick each notch.
import { DIAL_CODE } from '../story/clueChain.js';
import { SAY } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from '../core/say.js';
import { progress } from '../core/roomState.js';
import { paintDialLock } from '../room/paintCabinet.js';

export const DIAL_VIEW = { cx: 640, cy: 330, r: 150 };

export function wheelAt(x, y) {
  const { cx, cy, r } = DIAL_VIEW;
  if (y < cy - r * 0.9 || y > cy + r * 0.9) return null;
  for (let i = 0; i < 3; i++) {
    const wx = cx - r * 0.66 + i * r * 0.66;
    if (Math.abs(x - wx) < r * 0.3) return { wheel: i, dir: y < cy + r * 0.13 ? 1 : -1 };
  }
  return null;
}

export function turnWheel(s, wheel, dir, now) {
  s.dial[wheel] = (s.dial[wheel] + dir + 10) % 10;
  sfx.dialTick();
  if (s.dial.every((d, i) => d === DIAL_CODE[i])) {
    s.cabinetOpen = true;
    s.closeup = null;
    sfx.dialOpen();
    say(s, SAY.dialOpen, now);
    progress(s, now);
  }
}

export function paintDialCloseup(ctx, s) {
  const { cx, cy, r } = DIAL_VIEW;
  // the steel door behind it
  ctx.fillStyle = '#56636c';
  ctx.fillRect(cx - 300, cy - 250, 600, 470);
  ctx.fillStyle = '#3c464d';
  ctx.fillRect(cx - 40, cy - 250, 8, 470);
  paintDialLock(ctx, cx, cy, r, s.dial, false);
  // notch arrows above and below each wheel
  ctx.fillStyle = '#d9d2bc';
  for (let i = 0; i < 3; i++) {
    const wx = cx - r * 0.66 + i * r * 0.66;
    ctx.beginPath();
    ctx.moveTo(wx, cy - r * 0.62); ctx.lineTo(wx - 14, cy - r * 0.45); ctx.lineTo(wx + 14, cy - r * 0.45);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(wx, cy + r * 0.92); ctx.lineTo(wx - 14, cy + r * 0.75); ctx.lineTo(wx + 14, cy + r * 0.75);
    ctx.fill();
  }
}
