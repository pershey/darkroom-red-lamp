// The long wet bench with its locked drawer.
import { BENCH, DRAWER } from './layout.js';

export function paintBench(ctx, s) {
  const { x, y, w, h } = BENCH;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(x + 8, y + h, w, 12);
  // front
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#5b4632');
  g.addColorStop(1, '#3a2c20');
  ctx.fillStyle = g;
  ctx.fillRect(x, y + 10, w, h - 10);
  // worn top
  ctx.fillStyle = '#2f3430';
  ctx.fillRect(x - 8, y, w + 16, 14);
  ctx.fillStyle = '#4a514b';
  ctx.fillRect(x - 8, y, w + 16, 3);
  // planks
  ctx.strokeStyle = 'rgba(20,14,8,0.6)';
  ctx.lineWidth = 1.5;
  for (let px = x + 90; px < x + w; px += 120) {
    ctx.beginPath();
    ctx.moveTo(px, y + 14); ctx.lineTo(px, y + h);
    ctx.stroke();
  }
  // drawer
  const d = DRAWER;
  ctx.fillStyle = s.drawerOpen ? '#20180f' : '#6a5238';
  ctx.fillRect(d.x, d.y, d.w, d.h);
  ctx.strokeStyle = '#21180e';
  ctx.lineWidth = 3;
  ctx.strokeRect(d.x, d.y, d.w, d.h);
  if (!s.drawerOpen) {
    ctx.fillStyle = '#b08a3c';
    ctx.beginPath();
    ctx.roundRect(d.x + d.w / 2 - 16, d.y + d.h / 2 - 16, 32, 32, 6);
    ctx.fill();
    ctx.fillStyle = '#16110a';
    ctx.beginPath();
    ctx.arc(d.x + d.w / 2, d.y + d.h / 2 - 4, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillRect(d.x + d.w / 2 - 2, d.y + d.h / 2 - 2, 4, 11);
  } else {
    // pulled out
    ctx.fillStyle = '#7a5f42';
    ctx.fillRect(d.x - 10, d.y + d.h - 6, d.w + 20, 26);
    if (s.negativeInDrawer) {
      ctx.fillStyle = '#3a2a1e';
      ctx.fillRect(d.x + 20, d.y + d.h - 2, 120, 12);
    }
  }
  // a stool under the bench
  ctx.fillStyle = '#2c2621';
  ctx.fillRect(x + w - 150, y + h - 4, 80, 10);
  ctx.fillRect(x + w - 140, y + h + 6, 8, 60);
  ctx.fillRect(x + w - 88, y + h + 6, 8, 60);
}
