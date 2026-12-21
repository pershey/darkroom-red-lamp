// The drying line strung across the room with old test strips pegged to it, and the safelight lamp itself.
import { LINE, STRIPS, LAMP } from './layout.js';

export function paintDryingLine(ctx, time) {
  ctx.strokeStyle = '#2a2620';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(LINE.x0, LINE.y);
  ctx.quadraticCurveTo((LINE.x0 + LINE.x1) / 2, LINE.y + 16, LINE.x1, LINE.y);
  ctx.stroke();
  for (const st of STRIPS) {
    const sway = Math.sin(time * 0.9 + st.x) * 0.02;
    const sag = 16 * (1 - Math.pow((st.x - (LINE.x0 + LINE.x1) / 2) / ((LINE.x1 - LINE.x0) / 2), 2));
    ctx.save();
    ctx.translate(st.x, LINE.y + sag);
    ctx.rotate(st.tilt + sway);
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(-st.w / 2 + 5, 6, st.w, st.h);
    ctx.fillStyle = st.kind === 'test' ? '#ddd6c4' : '#d8d1c0';
    ctx.fillRect(-st.w / 2, 2, st.w, st.h);
    if (st.kind === 'grey') paintDryingPrint(ctx, st);
    if (st.kind === 'test') {
      // a test strip: bands of exposure from pale to black
      for (let i = 0; i < 5; i++) {
        const v = 210 - i * 44;
        ctx.fillStyle = `rgb(${v},${v},${v - 6})`;
        ctx.fillRect(-st.w / 2 + 4, 8 + i * 12, st.w - 8, 12);
      }
      ctx.fillStyle = '#20202a';
      ctx.font = '7px "Courier New", monospace';
      ctx.textAlign = 'center';
      ctx.fillText('frame 4', 0, st.h - 6);
    }
    // the peg
    ctx.fillStyle = '#a07c4c';
    ctx.fillRect(-4, -6, 8, 16);
    ctx.restore();
  }

  // the safelight: a cast lamp with a dark red filter
  ctx.fillStyle = '#1d1b19';
  ctx.fillRect(LAMP.x - 2, 0, 4, LAMP.y - 18);
  ctx.fillStyle = '#2d2a26';
  ctx.beginPath();
  ctx.roundRect(LAMP.x - 46, LAMP.y - 20, 92, 48, 6);
  ctx.fill();
  ctx.fillStyle = '#8a1a12';
  ctx.fillRect(LAMP.x - 36, LAMP.y - 10, 72, 30);
  ctx.fillStyle = '#c0322a';
  ctx.fillRect(LAMP.x - 34, LAMP.y - 8, 68, 4);
  // the bare white bulb further along the ceiling
  ctx.fillStyle = '#1d1b19';
  ctx.fillRect(900, 0, 3, 42);
  ctx.fillStyle = '#e8e4d6';
  ctx.beginPath();
  ctx.arc(901, 52, 11, 0, Math.PI * 2);
  ctx.fill();
}

// Prints left to dry from the last roll: the same door, ajar, and someone standing in it. Nobody remembers taking them.
function paintDryingPrint(ctx, st) {
  const w = st.w - 8, h = st.h - 14, x = -st.w / 2 + 4, y = 6;
  ctx.fillStyle = '#4c4a46';
  ctx.fillRect(x, y, w, h);
  ctx.fillStyle = '#1a1816';
  ctx.fillRect(x + w * 0.25, y + h * 0.12, w * 0.5, h * 0.88);
  ctx.fillStyle = '#e8e2d2';
  ctx.fillRect(x + w * 0.27, y + h * 0.14, w * 0.12, h * 0.86);
  // the figure
  ctx.fillStyle = '#0b0a09';
  ctx.beginPath();
  ctx.arc(x + w * 0.52, y + h * 0.4, w * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(x + w * 0.44, y + h * 0.47, w * 0.16, h * 0.53);
}
