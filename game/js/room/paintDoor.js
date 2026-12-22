// The way out: a heavy door, its keypad, the light switch and the photographer's strip of tape.
import { DOOR, KEYPAD, SWITCH, FLOOR_Y } from './layout.js';

export function paintDoor(ctx, s, time) {
  const { x, y, w, h } = DOOR;
  // frame
  ctx.fillStyle = '#2b2622';
  ctx.fillRect(x - 14, y - 14, w + 28, h + 14);
  if (s.doorOpen) {
    // the corridor beyond, lit
    const g = ctx.createLinearGradient(x, y, x + w, y);
    g.addColorStop(0, '#f4ecd0');
    g.addColorStop(1, '#c9bf9c');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.fillStyle = '#a89c78';
    ctx.fillRect(x, y + h * 0.78, w, h * 0.22);
    // the door swung in
    ctx.fillStyle = '#3d2f25';
    ctx.beginPath();
    ctx.moveTo(x, y); ctx.lineTo(x - 70, y + 30); ctx.lineTo(x - 70, y + h - 10); ctx.lineTo(x, y + h);
    ctx.fill();
    return;
  }
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#4a3628');
  g.addColorStop(0.5, '#5c4433');
  g.addColorStop(1, '#3e2d22');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  // panels
  ctx.strokeStyle = 'rgba(20,12,6,0.7)';
  ctx.lineWidth = 3;
  ctx.strokeRect(x + 22, y + 26, w - 44, h * 0.38);
  ctx.strokeRect(x + 22, y + h * 0.46, w - 44, h * 0.46);
  // light trap curtain rail and the light under the door
  ctx.fillStyle = '#18120c';
  ctx.fillRect(x - 14, y - 22, w + 28, 8);
  const pulse = 0.55 + Math.sin(time * 0.7) * 0.08;
  ctx.fillStyle = `rgba(255,236,180,${pulse})`;
  ctx.fillRect(x + 6, FLOOR_Y + 60, w - 12, 3);
  // handle and bolt
  ctx.fillStyle = '#9c9a92';
  ctx.fillRect(x + w - 34, y + h * 0.5, 12, 40);
  ctx.fillStyle = '#6b6a64';
  ctx.fillRect(x + w - 6, y + h * 0.5 + 10, 16, 14);
  // the tape note, low on the door at eye level for someone kneeling by the shelf
  ctx.save();
  ctx.translate(x + w / 2, y + 330);
  ctx.rotate(-0.04);
  ctx.fillStyle = '#d8cfa8';
  ctx.fillRect(-70, -16, 140, 32);
  ctx.fillStyle = '#26221c';
  ctx.font = 'bold 13px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('THE SHELF', 0, -6);
  ctx.fillText('REMEMBERS', 0, 9);
  ctx.restore();

  paintKeypad(ctx, s);
  paintSwitch(ctx, s);
}

function paintKeypad(ctx, s) {
  const { x, y, w, h } = KEYPAD;
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(x + 4, y + 4, w, h);
  ctx.fillStyle = '#2c2f31';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 5);
  ctx.fill();
  ctx.fillStyle = '#0b1a10';
  ctx.fillRect(x + 6, y + 6, w - 12, 20);
  const kw = (w - 20) / 3;
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = '#9fa3a6';
      ctx.fillRect(x + 7 + c * (kw + 3), y + 32 + r * 20, kw, 16);
      ctx.fillStyle = '#2a2c2e';
      ctx.font = 'bold 11px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('123456789C0E'[r * 3 + c], x + 7 + c * (kw + 3) + kw / 2, y + 40 + r * 20);
    }
  }
}

// Lit things carry their own light: the keypad's green display and the strip of corridor light under the door.
// Painted after the room light, so the safelight does not swallow them.
export function paintDoorGlow(ctx, s, time) {
  if (s.doorOpen) return;
  const { x, y, w } = KEYPAD;
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const g = ctx.createRadialGradient(x + w / 2, y + 16, 2, x + w / 2, y + 16, 60);
  g.addColorStop(0, 'rgba(150,255,120,0.5)');
  g.addColorStop(1, 'rgba(150,255,120,0)');
  ctx.fillStyle = g;
  ctx.fillRect(x - 40, y - 40, w + 80, 110);
  ctx.restore();
  ctx.fillStyle = '#06140a';
  ctx.fillRect(x + 6, y + 6, w - 12, 20);
  ctx.fillStyle = '#7dff9a';
  ctx.shadowColor = '#3dff7a';
  ctx.shadowBlur = 8;
  ctx.font = 'bold 15px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((s.keypad + '----').slice(0, 4), x + w / 2, y + 17);
  ctx.shadowBlur = 0;
  // backlit brass keys: the one bright, warm thing on the cold side of the room
  const keys = '123456789C0E';
  const kw = (w - 16) / 3;
  const kh = (KEYPAD.h - 40) / 4;
  ctx.font = `bold ${Math.round(kh * 0.62)}px Georgia, serif`;
  for (let i = 0; i < 12; i++) {
    const kx = x + 6 + (i % 3) * (kw + 2);
    const ky = y + 32 + Math.floor(i / 3) * (kh + 2);
    ctx.fillStyle = '#b8924f';
    ctx.fillRect(kx, ky, kw, kh);
    ctx.fillStyle = '#e8c77a';
    ctx.fillRect(kx, ky, kw, 2);
    ctx.fillStyle = '#20160a';
    ctx.fillText(keys[i], kx + kw / 2, ky + kh / 2 + 1);
  }
  // corridor light leaking under the door
  const pulse = 0.75 + Math.sin(time * 0.7) * 0.1;
  const L = ctx.createLinearGradient(0, DOOR.y + DOOR.h - 4, 0, DOOR.y + DOOR.h + 40);
  L.addColorStop(0, `rgba(255,236,180,${pulse})`);
  L.addColorStop(1, 'rgba(255,236,180,0)');
  ctx.fillStyle = L;
  ctx.beginPath();
  ctx.moveTo(DOOR.x + 4, DOOR.y + DOOR.h - 4); ctx.lineTo(DOOR.x + DOOR.w - 4, DOOR.y + DOOR.h - 4);
  ctx.lineTo(DOOR.x + DOOR.w + 40, DOOR.y + DOOR.h + 40); ctx.lineTo(DOOR.x - 40, DOOR.y + DOOR.h + 40);
  ctx.fill();
}

function paintSwitch(ctx, s) {
  const { x, y, w, h } = SWITCH;
  ctx.fillStyle = '#d6d0c0';
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, 4);
  ctx.fill();
  ctx.strokeStyle = '#8c8676';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  // two rockers: the white bulb on top, the safelight below
  const up = s.light === 'white';
  ctx.fillStyle = up ? '#f5f2e8' : '#8f8a7c';
  ctx.fillRect(x + 10, y + 7, w - 20, 18);
  ctx.fillStyle = up ? '#8f8a7c' : '#c4382a';
  ctx.fillRect(x + 10, y + 32, w - 20, 18);
  ctx.fillStyle = '#3a3630';
  ctx.font = 'bold 8px monospace';
  ctx.textAlign = 'center';
  ctx.fillText('WHITE', x + w / 2, y + 17);
  ctx.fillText('SAFE', x + w / 2, y + 42);
}
