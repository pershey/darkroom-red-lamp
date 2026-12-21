// The look shared by every plate, pill and slot drawn over the room: deep navy glass in a thin brass rim,
// cream serif lettering, gold for what matters.
export const BRASS = {
  fill: 'rgba(9,16,24,0.84)',
  fillHi: 'rgba(28,36,40,0.92)',
  rim: '#a88652',
  rimHi: '#f0c66e',
  text: '#efe3c8',
  dim: '#8f9aa0',
  gold: '#e2b862',
  open: '#8fe0a0',
  shut: '#e8705a',
  serif: 'Georgia, "Times New Roman", serif',
};

export function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function brassPlate(ctx, x, y, w, h, { r = 8, hi = false, fill } = {}) {
  roundRect(ctx, x, y, w, h, r);
  ctx.fillStyle = fill || (hi ? BRASS.fillHi : BRASS.fill);
  ctx.fill();
  ctx.lineWidth = hi ? 2.2 : 1.4;
  ctx.strokeStyle = hi ? BRASS.rimHi : BRASS.rim;
  ctx.stroke();
}

// A small padlock: shackle closed or swung open, body in the state's colour.
export function paintPadlock(ctx, cx, cy, size, open) {
  const c = open ? BRASS.open : BRASS.shut;
  ctx.save();
  ctx.strokeStyle = c;
  ctx.lineWidth = size * 0.16;
  ctx.beginPath();
  const sx = open ? cx + size * 0.18 : cx;
  ctx.arc(sx, cy - size * 0.12, size * 0.26, Math.PI, open ? Math.PI * 1.9 : Math.PI * 2);
  if (!open) ctx.lineTo(cx + size * 0.26, cy);
  ctx.stroke();
  ctx.fillStyle = c;
  roundRect(ctx, cx - size * 0.38, cy - size * 0.05, size * 0.76, size * 0.55, size * 0.08);
  ctx.fill();
  ctx.fillStyle = 'rgba(9,16,24,0.9)';
  ctx.beginPath();
  ctx.arc(cx, cy + size * 0.2, size * 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}
