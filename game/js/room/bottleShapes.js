// The four bottle silhouettes. The shelf and the photograph draw them with the same outlines,
// which is how the player matches the photo to the room.

export const BOTTLE_SIZE = { tall: [22, 92], cone: [46, 70], flask: [44, 74], jug: [46, 64] };

export function bottlePath(ctx, shape, x, base, k = 1) {
  const [w, h] = BOTTLE_SIZE[shape].map((v) => v * k);
  ctx.beginPath();
  if (shape === 'tall') {
    ctx.moveTo(x - w / 2, base);
    ctx.lineTo(x - w / 2, base - h * 0.75);
    ctx.lineTo(x - w * 0.22, base - h * 0.85);
    ctx.lineTo(x - w * 0.22, base - h);
    ctx.lineTo(x + w * 0.22, base - h);
    ctx.lineTo(x + w * 0.22, base - h * 0.85);
    ctx.lineTo(x + w / 2, base - h * 0.75);
    ctx.lineTo(x + w / 2, base);
  } else if (shape === 'cone') {
    ctx.moveTo(x - w / 2, base);
    ctx.lineTo(x - w * 0.12, base - h * 0.7);
    ctx.lineTo(x - w * 0.12, base - h);
    ctx.lineTo(x + w * 0.12, base - h);
    ctx.lineTo(x + w * 0.12, base - h * 0.7);
    ctx.lineTo(x + w / 2, base);
  } else if (shape === 'flask') {
    ctx.moveTo(x - w * 0.12, base - h);
    ctx.lineTo(x + w * 0.12, base - h);
    ctx.lineTo(x + w * 0.12, base - h * 0.62);
    ctx.arc(x, base - h * 0.32, w / 2, -Math.PI / 2 + 0.25, Math.PI * 1.5 - 0.25);
    ctx.lineTo(x - w * 0.12, base - h);
  } else {
    ctx.moveTo(x - w / 2, base);
    ctx.lineTo(x - w / 2, base - h * 0.7);
    ctx.quadraticCurveTo(x - w / 2, base - h * 0.82, x - w * 0.18, base - h * 0.84);
    ctx.lineTo(x - w * 0.18, base - h);
    ctx.lineTo(x + w * 0.18, base - h);
    ctx.lineTo(x + w * 0.18, base - h * 0.84);
    ctx.quadraticCurveTo(x + w / 2, base - h * 0.82, x + w / 2, base - h * 0.7);
    ctx.lineTo(x + w / 2, base);
    // the jug's handle
    ctx.moveTo(x + w / 2, base - h * 0.62);
    ctx.quadraticCurveTo(x + w * 0.85, base - h * 0.5, x + w / 2, base - h * 0.3);
  }
  ctx.closePath();
}
