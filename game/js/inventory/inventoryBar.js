// The strip under the room: everything you have found, the one in your hand lifted and outlined.
import { ROOM_W, ROOM_H, BAR_H } from '../room/layout.js';
import { ITEMS, paintItemIcon } from './items.js';

const SLOT = { x0: 150, w: 92, h: 64, gap: 10 };
export const HINT_LAMP = { x: ROOM_W - 214, y: ROOM_H + 12, w: 96, h: 60 };
export const LIGHT_BADGE = { x: ROOM_W - 108, y: ROOM_H + 12, w: 96, h: 60 };

function slotRect(i) {
  return { x: SLOT.x0 + i * (SLOT.w + SLOT.gap), y: ROOM_H + 10, w: SLOT.w, h: SLOT.h };
}

export function slotAt(s, x, y) {
  for (let i = 0; i < s.inventory.length; i++) {
    const r = slotRect(i);
    if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) return s.inventory[i];
  }
  return null;
}

export function inside(r, x, y) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function paintInventoryBar(ctx, s, stalled, now) {
  const y = ROOM_H;
  const g = ctx.createLinearGradient(0, y, 0, y + BAR_H);
  g.addColorStop(0, '#161212');
  g.addColorStop(1, '#0b0909');
  ctx.fillStyle = g;
  ctx.fillRect(0, y, ROOM_W, BAR_H);
  ctx.fillStyle = '#3a1e1a';
  ctx.fillRect(0, y, ROOM_W, 2);
  ctx.fillStyle = '#c9b48e';
  ctx.font = 'bold 15px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText('FOUND', 22, y + 30);
  ctx.fillStyle = '#7d6e58';
  ctx.font = '12px "Courier New", monospace';
  ctx.fillText(`${s.inventory.length} item${s.inventory.length === 1 ? '' : 's'}`, 22, y + 52);

  for (let i = 0; i < 8; i++) {
    const r = slotRect(i);
    const id = s.inventory[i];
    const sel = id && s.selected === id;
    ctx.fillStyle = sel ? '#3d2620' : '#1f1918';
    ctx.fillRect(r.x, r.y - (sel ? 4 : 0), r.w, r.h);
    ctx.strokeStyle = sel ? '#ff6a4a' : '#3a302c';
    ctx.lineWidth = sel ? 2.5 : 1.5;
    ctx.strokeRect(r.x, r.y - (sel ? 4 : 0), r.w, r.h);
    if (!id) continue;
    paintItemIcon(ctx, id, r.x + r.w / 2, r.y + 24 - (sel ? 4 : 0), 40);
    ctx.fillStyle = sel ? '#ffd8c4' : '#cbbfa8';
    ctx.font = '11px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, r.x + r.w / 2, r.y + r.h - 9 - (sel ? 4 : 0));
    ctx.fillStyle = '#6a5d4c';
    ctx.fillText(String(i + 1), r.x + 8, r.y + 10);
  }

  // hint lamp: dark until the room stalls
  const h = HINT_LAMP;
  const pulse = stalled ? 0.6 + 0.4 * Math.sin(now * 4) : 0;
  ctx.fillStyle = '#1f1918';
  ctx.fillRect(h.x, h.y, h.w, h.h);
  ctx.fillStyle = stalled ? `rgba(255,190,90,${0.5 + pulse * 0.5})` : '#3a332a';
  ctx.beginPath();
  ctx.arc(h.x + 22, h.y + 30, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = stalled ? '#ffd9a0' : '#6a5d4c';
  ctx.font = 'bold 12px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('HINT', h.x + 40, h.y + 24);
  ctx.font = '10px "Courier New", monospace';
  ctx.fillText(stalled ? 'stuck? [H]' : 'unlit', h.x + 40, h.y + 40);

  // the light that is on
  const b = LIGHT_BADGE;
  ctx.fillStyle = '#1f1918';
  ctx.fillRect(b.x, b.y, b.w, b.h);
  ctx.fillStyle = s.light === 'red' ? '#d4301e' : '#f2f0e2';
  ctx.fillRect(b.x + 10, b.y + 10, 20, 40);
  ctx.fillStyle = '#cbbfa8';
  ctx.font = 'bold 12px "Courier New", monospace';
  ctx.fillText(s.light === 'red' ? 'SAFE' : 'WHITE', b.x + 38, b.y + 24);
  ctx.font = '10px "Courier New", monospace';
  ctx.fillText('light [L]', b.x + 38, b.y + 40);
}
