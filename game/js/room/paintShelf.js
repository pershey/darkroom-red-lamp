// The chemical shelf above the trays: four bottles, each with a big number on its label.
import { SHELF } from './layout.js';
import { SHELF_NOW } from '../story/puzzleKey.js';
import { bottlePath, BOTTLE_SIZE } from './bottleShapes.js';

const GLASS = { flask: '#9fb8a0', jug: '#6f5a2e', tall: '#7b4a1c', cone: '#b9c6c8' };

export function paintBottleRow(ctx, x, y, w, k, labels = true) {
  const gap = w / SHELF_NOW.length;
  SHELF_NOW.forEach((b, i) => {
    const bx = x + gap * (i + 0.5);
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(bx + 6 * k, y, 24 * k, 4 * k, 0, 0, Math.PI * 2);
    ctx.fill();
    bottlePath(ctx, b.shape, bx, y, k);
    ctx.fillStyle = GLASS[b.shape];
    ctx.fill();
    ctx.strokeStyle = '#1c1a16';
    ctx.lineWidth = 1.6 * k;
    ctx.stroke();
    // highlight
    ctx.fillStyle = 'rgba(255,255,255,0.22)';
    ctx.fillRect(bx - BOTTLE_SIZE[b.shape][0] * k * 0.32, y - BOTTLE_SIZE[b.shape][1] * k * 0.66, 3 * k, BOTTLE_SIZE[b.shape][1] * k * 0.4);
    if (labels) {
      const lh = BOTTLE_SIZE[b.shape][1] * k;
      const lw = 30 * k;
      ctx.fillStyle = '#f1ead6';
      ctx.fillRect(bx - lw / 2, y - lh * 0.5, lw, 26 * k);
      ctx.fillStyle = '#1d1b18';
      ctx.font = `bold ${Math.round(17 * k)}px Georgia, serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(b.digit), bx, y - lh * 0.5 + 11 * k);
      ctx.font = `${Math.max(5, Math.round(5 * k))}px monospace`;
      ctx.fillText(b.name, bx, y - lh * 0.5 + 22 * k);
    }
  });
}

export function paintShelf(ctx) {
  const { x, y, w } = SHELF;
  // brackets
  ctx.fillStyle = '#3a3530';
  ctx.fillRect(x + 20, y, 8, 26);
  ctx.fillRect(x + w - 28, y, 8, 26);
  // board
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(x + 6, y + 10, w, 8);
  ctx.fillStyle = '#5c4a36';
  ctx.fillRect(x, y, w, 10);
  ctx.fillStyle = '#7b654b';
  ctx.fillRect(x, y, w, 2);
  paintBottleRow(ctx, x, y, w, 1);
}
