// The steel cabinet on the left wall and the three-wheel dial lock on its door.
import { CABINET, DIAL } from './layout.js';

export function paintCabinet(ctx, s) {
  const { x, y, w, h } = CABINET;
  // shadow on the wall
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.fillRect(x + 10, y + 8, w, h);
  // body
  const g = ctx.createLinearGradient(x, 0, x + w, 0);
  g.addColorStop(0, '#4f5c66');
  g.addColorStop(0.5, '#6b7a85');
  g.addColorStop(1, '#3f4a52');
  ctx.fillStyle = g;
  ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = '#2a3238';
  ctx.lineWidth = 3;
  ctx.strokeRect(x, y, w, h);

  if (!s.cabinetOpen) {
    // closed doors
    ctx.fillStyle = '#5f6d77';
    ctx.fillRect(x + 10, y + 12, w / 2 - 12, h - 24);
    ctx.fillRect(x + w / 2 + 2, y + 12, w / 2 - 12, h - 24);
    ctx.strokeStyle = '#323b42';
    ctx.lineWidth = 2;
    ctx.strokeRect(x + 10, y + 12, w / 2 - 12, h - 24);
    ctx.strokeRect(x + w / 2 + 2, y + 12, w / 2 - 12, h - 24);
    // vents
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = '#2f373d';
      ctx.fillRect(x + 26, y + 40 + i * 10, 50, 3);
      ctx.fillRect(x + w / 2 + 18, y + 40 + i * 10, 50, 3);
    }
    // rust at the foot
    ctx.fillStyle = 'rgba(120,64,30,0.45)';
    ctx.fillRect(x + 4, y + h - 30, w - 8, 18);
    // hasp and dial lock
    paintDialLock(ctx, DIAL.x, DIAL.y, DIAL.r, s.dial, false);
  } else {
    // open: shelves with what is left inside
    ctx.fillStyle = '#1c2125';
    ctx.fillRect(x + 10, y + 12, w - 20, h - 24);
    ctx.fillStyle = '#4a555d';
    for (let i = 1; i < 4; i++) ctx.fillRect(x + 10, y + 12 + i * 110, w - 20, 6);
    // the doors swung out
    ctx.fillStyle = '#56636c';
    ctx.beginPath();
    ctx.moveTo(x, y + 6); ctx.lineTo(x - 26, y + 24); ctx.lineTo(x - 26, y + h - 24); ctx.lineTo(x, y + h - 6);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(x + w, y + 6); ctx.lineTo(x + w + 22, y + 24); ctx.lineTo(x + w + 22, y + h - 24); ctx.lineTo(x + w, y + h - 6);
    ctx.fill();
    // old bottles and boxes
    ctx.fillStyle = '#6b5a3a';
    ctx.fillRect(x + 24, y + 70, 30, 52);
    ctx.fillStyle = '#3a4a3a';
    ctx.fillRect(x + 120, y + 300, 40, 30);
    if (!s.cabinetTaken.paper) {
      ctx.fillStyle = '#1b1b1d';
      ctx.fillRect(x + 40, y + 186, 90, 30);
      ctx.fillStyle = '#c33626';
      ctx.fillRect(x + 40, y + 196, 90, 9);
    }
    if (!s.cabinetTaken.tongs) {
      ctx.strokeStyle = '#c8ccd0';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(x + 40, y + 280); ctx.lineTo(x + 140, y + 300);
      ctx.moveTo(x + 40, y + 290); ctx.lineTo(x + 140, y + 296);
      ctx.stroke();
    }
    paintDialLock(ctx, x + w + 4, y + h / 2, 18, s.dial, true);
  }
}

// The lock as it hangs on the hasp: three numbered wheels in a brass body.
export function paintDialLock(ctx, cx, cy, r, wheels, open) {
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.beginPath();
  ctx.ellipse(cx + 5, cy + 6, r * 1.15, r * 1.25, 0, 0, Math.PI * 2);
  ctx.fill();
  // shackle
  ctx.strokeStyle = '#b9bcbe';
  ctx.lineWidth = r * 0.22;
  ctx.beginPath();
  ctx.arc(cx, cy - r * (open ? 1.2 : 0.7), r * 0.55, Math.PI, 0);
  ctx.stroke();
  // body
  const g = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
  g.addColorStop(0, '#e3b85a');
  g.addColorStop(1, '#8a6420');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.roundRect(cx - r, cy - r * 0.7, r * 2, r * 1.7, r * 0.3);
  ctx.fill();
  // wheels
  for (let i = 0; i < 3; i++) {
    const wx = cx - r * 0.66 + i * r * 0.66;
    ctx.fillStyle = '#1e1a14';
    ctx.fillRect(wx - r * 0.26, cy - r * 0.32, r * 0.52, r * 0.9);
    ctx.fillStyle = '#f1e6c8';
    ctx.font = `bold ${Math.round(r * 0.6)}px monospace`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(wheels[i]), wx, cy + r * 0.13);
  }
  ctx.restore();
}
