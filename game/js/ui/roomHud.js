// Over the room: the title and its one rule, the three locks, the narration line and the name of what is under the cursor.
// Kept to the edges so the room itself stays the picture.
import { ROOM_W, ROOM_H } from '../room/layout.js';
import { TITLE, RULE } from '../story/roomLines.js';
import { currentLine } from '../core/say.js';

const LOCK_NAMES = ['CABINET DIAL', 'DRAWER KEY', 'DOOR KEYPAD'];

export function paintRoomHud(ctx, s, hover, now) {
  // title plate
  ctx.fillStyle = 'rgba(8,4,4,0.62)';
  ctx.fillRect(14, 8, 214, 52);
  ctx.fillStyle = '#f0dcc0';
  ctx.font = 'bold 22px Georgia, serif';
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(TITLE, 26, 26);
  ctx.fillStyle = '#d99a84';
  ctx.font = 'italic 13px Georgia, serif';
  ctx.fillText(RULE, 26, 48);

  // the three locks
  const open = [s.cabinetOpen, s.drawerOpen, s.doorOpen];
  const x0 = ROOM_W - 3 * 128 - 14;
  open.forEach((o, i) => {
    const x = x0 + i * 128;
    ctx.fillStyle = 'rgba(8,4,4,0.62)';
    ctx.fillRect(x, 8, 120, 30);
    ctx.fillStyle = o ? '#7dd88c' : '#e0624a';
    ctx.beginPath();
    if (o) ctx.arc(x + 15, 23, 6, 0, Math.PI * 2);
    else ctx.rect(x + 9, 17, 12, 12);
    ctx.fill();
    ctx.fillStyle = '#eadcc4';
    ctx.font = 'bold 11px "Courier New", monospace';
    ctx.fillText(`${i + 1} ${LOCK_NAMES[i]}`, x + 27, 23);
  });

  // narration
  const line = currentLine(s, now);
  if (line) {
    ctx.save();
    ctx.globalAlpha = line.alpha;
    ctx.font = '17px Georgia, serif';
    const w = Math.min(ROOM_W - 120, ctx.measureText(line.text).width + 40);
    ctx.fillStyle = 'rgba(8,4,4,0.78)';
    ctx.fillRect(ROOM_W / 2 - w / 2, ROOM_H - 46, w, 34);
    ctx.fillStyle = line.text.startsWith('HINT') ? '#ffd9a0' : '#f3e6d0';
    ctx.textAlign = 'center';
    ctx.fillText(line.text, ROOM_W / 2, ROOM_H - 29, ROOM_W - 140);
    ctx.restore();
  }

  // what the cursor is on
  if (hover && !s.closeup) {
    const label = s.selected ? `Use ${s.selected} on ${hover.name}` : hover.name;
    ctx.font = 'bold 13px "Courier New", monospace';
    const w = ctx.measureText(label).width + 16;
    const x = Math.min(ROOM_W - w - 4, hover.mx + 14);
    ctx.fillStyle = 'rgba(8,4,4,0.8)';
    ctx.fillRect(x, hover.my - 26, w, 20);
    ctx.fillStyle = '#ffe2c8';
    ctx.textAlign = 'left';
    ctx.fillText(label, x + 8, hover.my - 16);
  }
}

// A thin outline round whatever the cursor is on, so the room answers before you click.
export function paintHoverOutline(ctx, hover) {
  if (!hover) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(255,220,190,0.55)';
  ctx.setLineDash([5, 4]);
  ctx.lineWidth = 1.5;
  ctx.strokeRect(hover.x - 3, hover.y - 3, hover.w + 6, hover.h + 6);
  ctx.restore();
}
