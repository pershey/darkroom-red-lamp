// Runs the darkroom: fits the canvas to the window, keeps the room's clock on real time
// (the lamp, the developer and the fixer keep going even while the tab is hidden) and paints every frame.
import { ROOM_W, ROOM_H, VIEW_H, HOTSPOTS, hotspotAt } from '../room/layout.js';
import { freshRoom, progress } from './roomState.js';
import { paintFrame } from './paintRoom.js';
import { listenToPlayer } from './playerInput.js';
import { tickEnlarger } from '../darkroom/enlarger.js';
import { tickChemistry } from '../darkroom/chemistry.js';
import { setUpShot, SHOT_TIME } from '../shots/shotScenes.js';

export function startDarkroom(canvas, shot) {
  const ctx = canvas.getContext('2d');
  const scene = document.createElement('canvas');
  scene.width = ROOM_W;
  scene.height = ROOM_H;
  const game = { s: freshRoom(0), clock: 0, mouse: { x: -1, y: -1 } };

  if (shot) {
    setUpShot(game.s, shot);
    game.clock = SHOT_TIME;
  }
  progress(game.s, game.s.lastProgressAt);

  const fit = () => fitCanvas(canvas, ctx, shot);
  window.addEventListener('resize', fit);
  fit();
  listenToPlayer(canvas, game);
  // a read-only look at the room's state, for the play-test script
  window.__darkroom = { state: () => game.s, clock: () => game.clock };

  const draw = () => paintFrame(ctx, scene, game.s, hoverOf(game, shot), game.clock, game.lookHeld);
  if (shot) {
    draw();
    requestAnimationFrame(() => { draw(); window.__shotReady = true; });
    return;
  }
  let last = performance.now();
  const step = () => {
    const t = performance.now();
    let dt = (t - last) / 1000;
    last = t;
    while (dt > 0) {
      const d = Math.min(0.1, dt);
      dt -= d;
      game.clock += d;
      tickEnlarger(game.s, d, game.clock);
      tickChemistry(game.s, d, game.clock);
    }
  };
  const frame = () => { step(); draw(); requestAnimationFrame(frame); };
  requestAnimationFrame(frame);
  setInterval(step, 250);
}

function fitCanvas(canvas, ctx, shot) {
  const dpr = shot ? 1 : window.devicePixelRatio || 1;
  const vw = shot ? ROOM_W : window.innerWidth;
  const vh = shot ? VIEW_H : window.innerHeight;
  const scale = Math.min(vw / ROOM_W, vh / VIEW_H);
  canvas.style.width = `${Math.floor(ROOM_W * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW_H * scale)}px`;
  canvas.width = Math.floor(ROOM_W * scale * dpr);
  canvas.height = Math.floor(VIEW_H * scale * dpr);
  ctx.setTransform(scale * dpr, 0, 0, scale * dpr, 0, 0);
}

// What the cursor is over (in a screenshot, the spot the shot names).
function hoverOf(game, shot) {
  const s = game.s;
  if (shot && s.hover) {
    const h = HOTSPOTS.find((x) => x.id === s.hover);
    return { ...h, mx: h.x + h.w * 0.6, my: h.y + 4 };
  }
  if (s.closeup || s.doorOpen || game.mouse.y >= ROOM_H) return null;
  const h = hotspotAt(game.mouse.x, game.mouse.y);
  return h ? { ...h, mx: game.mouse.x, my: game.mouse.y } : null;
}
