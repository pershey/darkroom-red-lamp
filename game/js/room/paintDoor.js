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
  // the tape note
  ctx.save();
  ctx.translate(x + w / 2, y + 120);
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
  ctx.fillRect(x + 6, y + 6, w - 12, 14);
  ctx.fillStyle = '#7dff9a';
  ctx.font = 'bold 10px monospace';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText((s.keypad + '____').slice(0, 4), x + w / 2, y + 13);
  for (let r = 0; r < 4; r++) {
    for (let c = 0; c < 3; c++) {
      ctx.fillStyle = '#9fa3a6';
      ctx.fillRect(x + 8 + c * 16, y + 26 + r * 16, 13, 12);
    }
  }
  ctx.fillStyle = '#d94a3a';
  ctx.beginPath();
  ctx.arc(x + w - 8, y + h - 5, 2.5, 0, Math.PI * 2);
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
