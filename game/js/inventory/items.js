// What can be carried, and how each thing is drawn as an icon in the inventory strip.

export const ITEMS = {
  tongs: { name: 'Steel tongs' },
  paper: { name: 'Photo paper' },
  key: { name: 'Brass key' },
  negative: { name: 'Negative strip' },
  exposed: { name: 'Exposed sheet' },
  print: { name: 'The last print' },
};

export function addItem(s, id) {
  if (!s.inventory.includes(id)) s.inventory.push(id);
}

export function removeItem(s, id) {
  s.inventory = s.inventory.filter((x) => x !== id);
  if (s.selected === id) s.selected = null;
}

export function paintItemIcon(ctx, id, cx, cy, size) {
  const u = size / 40;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(u, u);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  if (id === 'tongs') {
    ctx.strokeStyle = '#c8ccd0';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-14, -14); ctx.lineTo(10, 12); ctx.moveTo(-8, -16); ctx.lineTo(13, 8);
    ctx.stroke();
    ctx.fillStyle = '#e8eaec';
    ctx.fillRect(-17, -18, 10, 6);
  } else if (id === 'paper') {
    ctx.fillStyle = '#1b1b1d';
    ctx.fillRect(-15, -12, 30, 24);
    ctx.fillStyle = '#d23a2a';
    ctx.fillRect(-15, -4, 30, 7);
    ctx.fillStyle = '#f2ead8';
    ctx.font = 'bold 7px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PAPER', 0, 2);
  } else if (id === 'key') {
    ctx.strokeStyle = '#d6a542';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(-8, 0, 7, 0, Math.PI * 2);
    ctx.moveTo(-1, 0); ctx.lineTo(16, 0); ctx.moveTo(11, 0); ctx.lineTo(11, 6); ctx.moveTo(16, 0); ctx.lineTo(16, 7);
    ctx.stroke();
  } else if (id === 'negative') {
    ctx.fillStyle = '#3a2a1e';
    ctx.fillRect(-18, -9, 36, 18);
    ctx.fillStyle = '#c9a56a';
    for (let i = -16; i < 18; i += 5) { ctx.fillRect(i, -8, 2.5, 2.5); ctx.fillRect(i, 5.5, 2.5, 2.5); }
    ctx.fillStyle = '#7a6a58';
    for (let f = 0; f < 3; f++) ctx.fillRect(-16 + f * 11.5, -4, 9, 8);
  } else if (id === 'exposed') {
    ctx.fillStyle = '#efe9dc';
    ctx.fillRect(-14, -17, 28, 34);
    ctx.strokeStyle = '#8a8478';
    ctx.lineWidth = 1;
    ctx.strokeRect(-14, -17, 28, 34);
    ctx.fillStyle = '#8a8478';
    ctx.font = 'bold 14px serif';
    ctx.textAlign = 'center';
    ctx.fillText('?', 0, 5);
  } else if (id === 'print') {
    ctx.fillStyle = '#f4f0e6';
    ctx.fillRect(-15, -18, 30, 36);
    ctx.fillStyle = '#2a2a2a';
    ctx.fillRect(-12, -15, 24, 26);
    ctx.fillStyle = '#9a9a9a';
    ctx.fillRect(-10, -2, 3, 11); ctx.fillRect(-5, 2, 4, 7); ctx.fillRect(1, 1, 4, 8); ctx.fillRect(7, 3, 4, 6);
  }
  ctx.restore();
}
