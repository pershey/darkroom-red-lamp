// The two lights of the darkroom, applied to the painted room as real light would be:
// the safelight passes only red, so anything with no red in it (blue pencil) goes black;
// the white bulb shows true colours in a cold, flickering wash.
import { ROOM_W, ROOM_H, LAMP, TRAYS } from '../room/layout.js';
import { trayLiquid, paintFloatingSheet } from '../room/paintTrays.js';

const BULB = { x: 901, y: 52 };

export function applyRoomLight(ctx, s, time) {
  ctx.save();
  if (s.light === 'red') {
    ctx.globalCompositeOperation = 'multiply';
    // the safelight's pool is red; past it the room sinks into the cold blue-green of an unlit darkroom
    const pool = ctx.createRadialGradient(LAMP.x - 80, LAMP.y + 200, 80, LAMP.x - 80, LAMP.y + 200, 580);
    pool.addColorStop(0, 'rgb(255,52,38)');
    pool.addColorStop(0.52, 'rgb(255,52,38)');
    pool.addColorStop(0.64, 'rgb(130,72,84)');
    pool.addColorStop(0.76, 'rgb(58,132,146)');
    pool.addColorStop(1, 'rgb(50,120,134)');
    ctx.fillStyle = pool;
    ctx.fillRect(0, 0, ROOM_W, ROOM_H);
    const fall = ctx.createRadialGradient(LAMP.x, LAMP.y + 40, 60, LAMP.x, LAMP.y + 200, 820);
    fall.addColorStop(0, 'rgb(255,255,255)');
    fall.addColorStop(0.55, 'rgb(205,205,205)');
    fall.addColorStop(1, 'rgb(130,130,130)');
    ctx.fillStyle = fall;
    ctx.fillRect(0, 0, ROOM_W, ROOM_H);
    ctx.globalCompositeOperation = 'lighter';
    const glow = ctx.createRadialGradient(LAMP.x, LAMP.y, 4, LAMP.x, LAMP.y, 170);
    glow.addColorStop(0, 'rgba(255,70,40,0.55)');
    glow.addColorStop(1, 'rgba(255,40,20,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(LAMP.x - 170, 0, 340, LAMP.y + 170);
    ctx.globalCompositeOperation = 'source-over';
    paintSafelightGlare(ctx, s, time);
  } else {
    const flicker = 0.93 + 0.07 * Math.sin(time * 37) * Math.sin(time * 3.1);
    ctx.globalCompositeOperation = 'multiply';
    // a bare bulb: warm where it falls, the far corners left to a deep blue night
    const v = Math.round(255 * flicker);
    ctx.fillStyle = `rgb(${v},${Math.round(v * 0.94)},${Math.round(v * 0.84)})`;
    ctx.fillRect(0, 0, ROOM_W, ROOM_H);
    // one pool of light on the bench and the trays; the walls beyond it sink into blue-green shadow
    const fall = ctx.createRadialGradient(800, 420, 30, 780, 400, 620);
    fall.addColorStop(0, 'rgb(255,246,222)');
    fall.addColorStop(0.34, 'rgb(255,222,168)');
    fall.addColorStop(0.64, 'rgb(60,156,168)');
    fall.addColorStop(1, 'rgb(26,84,100)');
    ctx.fillStyle = fall;
    ctx.fillRect(0, 0, ROOM_W, ROOM_H);
    ctx.globalCompositeOperation = 'lighter';
    // where the bulb catches an edge: the bench's front lip and the door handle
    const lip = ctx.createLinearGradient(250, 0, 980, 0);
    lip.addColorStop(0, 'rgba(255,214,150,0)');
    lip.addColorStop(0.65, 'rgba(255,214,150,0.55)');
    lip.addColorStop(1, 'rgba(255,214,150,0.1)');
    ctx.fillStyle = lip;
    ctx.fillRect(250, 468, 728, 3);
    ctx.fillStyle = 'rgba(255,220,160,0.5)';
    ctx.fillRect(1136, 362, 4, 34);
    ctx.globalCompositeOperation = 'lighter';
    // the bulb's cone, faint in the air, from the flex down to the trays
    const cone = ctx.createLinearGradient(0, BULB.y, 0, 470);
    cone.addColorStop(0, 'rgba(255,236,190,0.22)');
    cone.addColorStop(1, 'rgba(255,236,190,0.02)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(BULB.x - 14, BULB.y + 8); ctx.lineTo(BULB.x + 14, BULB.y + 8);
    ctx.lineTo(990, 470); ctx.lineTo(610, 470);
    ctx.closePath();
    ctx.fill();
    const glow = ctx.createRadialGradient(BULB.x, BULB.y, 2, BULB.x, BULB.y, 90);
    glow.addColorStop(0, 'rgba(255,255,236,0.7)');
    glow.addColorStop(1, 'rgba(255,255,236,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(BULB.x - 90, 0, 180, 150);
  }
  ctx.restore();
  paintVignette(ctx, s.light === 'red' ? 0.62 : 0.5);
}

// Under the safelight the baths are dark mirrors: the lamp's reflection hides whatever lies on the bottom.
function paintSafelightGlare(ctx, s, time) {
  for (const t of TRAYS) {
    const L = trayLiquid(t);
    ctx.fillStyle = 'rgb(34,4,2)';
    ctx.fillRect(L.x, L.y, L.w, L.h);
    const gx = L.x + L.w * (0.35 + 0.05 * Math.sin(time * 0.8 + t.x));
    const g = ctx.createRadialGradient(gx, L.y + 8, 1, gx, L.y + 8, L.w * 0.5);
    g.addColorStop(0, 'rgba(255,120,90,0.9)');
    g.addColorStop(0.25, 'rgba(220,40,20,0.55)');
    g.addColorStop(1, 'rgba(120,10,0,0)');
    ctx.fillStyle = g;
    ctx.fillRect(L.x, L.y, L.w, L.h);
    // a sheet floating on top is not under the glare: it shows, in red, as everything else does
    if (s.sheet && s.sheet.tray === t.id) {
      paintFloatingSheet(ctx, s, t, time);
      ctx.save();
      ctx.globalCompositeOperation = 'multiply';
      ctx.fillStyle = 'rgb(225,46,34)';
      ctx.fillRect(L.x, L.y - 6, L.w, L.h + 12);
      ctx.restore();
    }
  }
}

function paintVignette(ctx, strength) {
  const v = ctx.createRadialGradient(ROOM_W / 2, ROOM_H * 0.45, ROOM_H * 0.35, ROOM_W / 2, ROOM_H * 0.5, ROOM_W * 0.75);
  v.addColorStop(0, 'rgba(0,0,0,0)');
  v.addColorStop(1, `rgba(0,0,0,${strength})`);
  ctx.fillStyle = v;
  ctx.fillRect(0, 0, ROOM_W, ROOM_H);
}
