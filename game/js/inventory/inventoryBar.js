// The strip under the room: everything you have found, the one in your hand lifted, rimmed in gold and
// marked IN HAND; then the hint lamp with its countdown, and the light that is on.
import { ROOM_W, ROOM_H, BAR_H } from '../room/layout.js';
import { ITEMS, paintItemIcon } from './items.js';
import { STALL_SECONDS } from '../hints/stallHint.js';
import { BRASS, brassPlate } from '../ui/brassPanel.js';

const SLOT = { x0: 150, w: 92, h: 64, gap: 10 };
export const HINT_LAMP = { x: ROOM_W - 222, y: ROOM_H + 12, w: 104, h: 60 };
export const LIGHT_BADGE = { x: ROOM_W - 110, y: ROOM_H + 12, w: 98, h: 60 };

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
  g.addColorStop(0, '#111c26');
  g.addColorStop(1, '#070c12');
  ctx.fillStyle = g;
  ctx.fillRect(0, y, ROOM_W, BAR_H);
  ctx.fillStyle = BRASS.rim;
  ctx.fillRect(0, y, ROOM_W, 2);

  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = BRASS.gold;
  ctx.font = `bold 15px ${BRASS.serif}`;
  ctx.fillText('F O U N D', 22, y + 30);
  ctx.fillStyle = BRASS.dim;
  ctx.font = `italic 12px ${BRASS.serif}`;
  ctx.fillText(`${s.inventory.length} of 8 · keys 1-8`, 22, y + 52);

  for (let i = 0; i < 8; i++) {
    const r = slotRect(i);
    const id = s.inventory[i];
    const sel = id && s.selected === id;
    const lift = sel ? 4 : 0;
    if (!id) {
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(168,134,82,0.35)';
      ctx.lineWidth = 1;
      ctx.strokeRect(r.x + 0.5, r.y + 0.5, r.w, r.h);
      ctx.setLineDash([]);
      continue;
    }
    brassPlate(ctx, r.x, r.y - lift, r.w, r.h, { r: 7, hi: sel });
    paintItemIcon(ctx, id, r.x + r.w / 2, r.y + 26 - lift, 40);
    ctx.fillStyle = sel ? BRASS.gold : BRASS.text;
    ctx.font = `${sel ? 'bold ' : ''}12px ${BRASS.serif}`;
    ctx.textAlign = 'center';
    ctx.fillText(ITEMS[id].name, r.x + r.w / 2, r.y + r.h - 10 - lift);
    ctx.textAlign = 'left';
    ctx.fillStyle = BRASS.dim;
    ctx.font = `11px ${BRASS.serif}`;
    ctx.fillText(String(i + 1), r.x + 6, r.y + 10 - lift);
    if (sel) {
      ctx.fillStyle = BRASS.gold;
      ctx.font = `bold 9px ${BRASS.serif}`;
      ctx.textAlign = 'right';
      ctx.fillText('IN HAND', r.x + r.w - 6, r.y + 10 - lift);
    }
  }

  // hint lamp: dark until the room stalls, counting down to the moment it lights
  const h = HINT_LAMP;
  const pulse = stalled ? 0.6 + 0.4 * Math.sin(now * 4) : 0;
  brassPlate(ctx, h.x, h.y, h.w, h.h, { r: 8, hi: stalled });
  ctx.fillStyle = stalled ? `rgba(255,196,96,${0.5 + pulse * 0.5})` : '#2a3138';
  ctx.beginPath();
  ctx.arc(h.x + 22, h.y + 30, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.textAlign = 'left';
  ctx.fillStyle = stalled ? BRASS.gold : BRASS.text;
  ctx.font = `bold 13px ${BRASS.serif}`;
  ctx.fillText('HINT', h.x + 40, h.y + 22);
  ctx.font = `11px ${BRASS.serif}`;
  ctx.fillStyle = stalled ? BRASS.gold : BRASS.dim;
  const left = Math.max(0, Math.ceil(STALL_SECONDS - (now - s.lastProgressAt)));
  ctx.fillText(stalled ? 'ready · [H]' : s.doorOpen ? 'out' : `in ${left}s`, h.x + 40, h.y + 40);

  // the light that is on
  const b = LIGHT_BADGE;
  brassPlate(ctx, b.x, b.y, b.w, b.h, { r: 8 });
  ctx.fillStyle = s.light === 'red' ? '#d4301e' : '#fff2cf';
  ctx.beginPath();
  ctx.arc(b.x + 22, b.y + 30, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = BRASS.text;
  ctx.font = `bold 13px ${BRASS.serif}`;
  ctx.fillText(s.light === 'red' ? 'SAFE' : 'WHITE', b.x + 40, b.y + 22);
  ctx.fillStyle = BRASS.dim;
  ctx.font = `11px ${BRASS.serif}`;
  ctx.fillText('light · [L]', b.x + 40, b.y + 40);
  ctx.restore();
}
