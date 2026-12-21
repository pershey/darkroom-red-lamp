// Over the room: the title and its one rule, what the room asks of you now, the three locks,
// the narration line and the name of what is under the cursor. Kept to the edges so the room stays the picture.
import { ROOM_W, ROOM_H } from '../room/layout.js';
import { TITLE, RULE, OBJECTIVES } from '../story/roomLines.js';
import { currentLine } from '../core/say.js';
import { currentStage } from '../core/roomState.js';
import { BRASS, brassPlate, paintPadlock } from './brassPanel.js';

const LOCK_NAMES = ['Dial', 'Key', 'Keypad'];

export function paintRoomHud(ctx, s, hover, now) {
  ctx.save();
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  // title plate
  brassPlate(ctx, 12, 8, 236, 54);
  ctx.fillStyle = BRASS.gold;
  ctx.font = `bold 23px ${BRASS.serif}`;
  ctx.fillText(TITLE, 26, 27);
  ctx.fillStyle = BRASS.text;
  ctx.font = `italic 13px ${BRASS.serif}`;
  ctx.fillText(RULE, 26, 49);

  // what the room asks now
  if (!s.doorOpen) {
    const goal = OBJECTIVES[currentStage(s)];
    ctx.font = `15px ${BRASS.serif}`;
    const w = ctx.measureText(goal).width + 128;
    const x = 268;
    brassPlate(ctx, x, 10, w, 32, { r: 16 });
    ctx.fillStyle = BRASS.gold;
    ctx.font = `bold 11px ${BRASS.serif}`;
    ctx.fillText('OBJECTIVE', x + 16, 27);
    ctx.fillStyle = BRASS.text;
    ctx.font = `15px ${BRASS.serif}`;
    ctx.fillText(goal, x + 100, 27);
  }

  // time in the darkroom
  const t = Math.max(0, Math.floor((s.doorOpen ? s.finishedAt : now) - s.startedAt));
  const tx = ROOM_W - 452;
  brassPlate(ctx, tx, 8, 112, 54);
  ctx.fillStyle = BRASS.gold;
  ctx.font = `bold 11px ${BRASS.serif}`;
  ctx.fillText('TIME', tx + 14, 24);
  ctx.fillStyle = BRASS.text;
  ctx.font = `bold 22px ${BRASS.serif}`;
  ctx.fillText(`${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`, tx + 14, 46);

  // the three locks
  const open = [s.cabinetOpen, s.drawerOpen, s.doorOpen];
  const n = open.filter(Boolean).length;
  const px = ROOM_W - 330;
  brassPlate(ctx, px, 8, 318, 54);
  ctx.fillStyle = BRASS.gold;
  ctx.font = `bold 11px ${BRASS.serif}`;
  ctx.fillText('LOCKS', px + 14, 24);
  ctx.fillStyle = BRASS.text;
  ctx.font = `bold 20px ${BRASS.serif}`;
  ctx.fillText(`${n} / 3`, px + 14, 46);
  open.forEach((o, i) => {
    const x = px + 78 + i * 80;
    brassPlate(ctx, x, 14, 74, 42, { r: 6, fill: o ? 'rgba(20,48,32,0.9)' : 'rgba(40,16,14,0.9)' });
    paintPadlock(ctx, x + 18, 34, 22, o);
    ctx.fillStyle = BRASS.text;
    ctx.font = `bold 12px ${BRASS.serif}`;
    ctx.fillText(`${i + 1}`, x + 34, 26);
    ctx.font = `12px ${BRASS.serif}`;
    ctx.fillText(LOCK_NAMES[i], x + 34, 44);
  });

  // narration
  const line = currentLine(s, now);
  if (line) {
    ctx.save();
    ctx.globalAlpha = line.alpha;
    ctx.font = `italic 17px ${BRASS.serif}`;
    const w = Math.min(ROOM_W - 120, ctx.measureText(line.text).width + 48);
    brassPlate(ctx, ROOM_W / 2 - w / 2, ROOM_H - 48, w, 36, { r: 18 });
    ctx.fillStyle = line.text.startsWith('HINT') ? BRASS.gold : BRASS.text;
    ctx.textAlign = 'center';
    ctx.fillText(line.text, ROOM_W / 2, ROOM_H - 30, ROOM_W - 150);
    ctx.restore();
  }

  // what the cursor is on
  if (hover && !s.closeup) {
    const label = s.selected ? `Use ${s.selected} on ${hover.name}` : hover.name;
    ctx.font = `bold 14px ${BRASS.serif}`;
    const w = ctx.measureText(label).width + 22;
    const x = Math.min(ROOM_W - w - 4, hover.mx + 14);
    brassPlate(ctx, x, hover.my - 30, w, 24, { r: 12 });
    ctx.fillStyle = BRASS.text;
    ctx.textAlign = 'left';
    ctx.fillText(label, x + 11, hover.my - 18);
  }
  ctx.restore();
}

// A thin brass outline round whatever the cursor is on, so the room answers before you click.
export function paintHoverOutline(ctx, hover) {
  if (!hover) return;
  ctx.save();
  ctx.strokeStyle = 'rgba(240,198,110,0.75)';
  ctx.setLineDash([6, 4]);
  ctx.lineWidth = 2;
  ctx.strokeRect(hover.x - 3, hover.y - 3, hover.w + 6, hover.h + 6);
  ctx.restore();
}
