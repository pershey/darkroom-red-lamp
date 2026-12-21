// The photograph on frame 4 of the last roll: the chemical shelf as it stood the night the photographer left.
// It is black and white and a little soft: the bottle shapes read, the label numbers do not.
// `developed` (0..1) is how far the image has come up in the developer.
import { SHELF_IN_PHOTO } from '../story/puzzleKey.js';
import { bottlePath, BOTTLE_SIZE } from '../room/bottleShapes.js';

export function paintPrintPhoto(ctx, w, h, developed) {
  if (developed <= 0) return;
  const a = Math.min(1, developed);
  ctx.save();
  ctx.globalAlpha = a;
  // wall and shelf
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#5a5a5a');
  g.addColorStop(1, '#2e2e2e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  const shelfY = h * 0.78;
  ctx.fillStyle = '#151515';
  ctx.fillRect(0, shelfY, w, h * 0.06);
  ctx.fillStyle = '#9a9a9a';
  ctx.fillRect(0, shelfY - 1, w, Math.max(1, h * 0.012));
  // the four bottles in the photo's order
  const k = (h * 0.62) / 92;
  const gap = w / (SHELF_IN_PHOTO.length + 0.4);
  SHELF_IN_PHOTO.forEach((shape, i) => {
    const bx = gap * (i + 0.7);
    bottlePath(ctx, shape, bx, shelfY, k);
    ctx.fillStyle = '#d2d2d2';
    ctx.fill();
    ctx.strokeStyle = '#111';
    ctx.lineWidth = Math.max(0.6, k * 1.5);
    ctx.stroke();
    // smudged labels: there, but unreadable
    const lh = BOTTLE_SIZE[shape][1] * k;
    ctx.fillStyle = '#8c8c8c';
    ctx.fillRect(bx - 7 * k, shelfY - lh * 0.45, 14 * k, 12 * k);
  });
  // the edge of the door at the right, and a hand-written strip of tape
  ctx.fillStyle = '#1a1a1a';
  ctx.fillRect(w * 0.93, 0, w * 0.07, h);
  ctx.fillStyle = '#bdbdbd';
  ctx.fillRect(w * 0.48, h * 0.04, w * 0.4, h * 0.1);
  ctx.fillStyle = '#333';
  ctx.font = `${Math.max(5, Math.round(h * 0.075))}px Georgia, serif`;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText('as they stood', w * 0.5, h * 0.09);
  // grain and vignette of an old print
  const v = ctx.createRadialGradient(w / 2, h / 2, Math.min(w, h) * 0.2, w / 2, h / 2, Math.max(w, h) * 0.7);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, w, h);
  ctx.restore();
}
