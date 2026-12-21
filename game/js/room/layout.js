// Where everything in the darkroom stands, in the room's own 1280 x 716 picture space.
// One room, one frame: every hotspot the player can click is listed here with its name.

export const ROOM_W = 1280;
export const ROOM_H = 716;
export const BAR_H = 84; // the inventory strip under the room
export const VIEW_H = ROOM_H + BAR_H;

export const FLOOR_Y = 548;
export const BENCH = { x: 250, y: 468, w: 728, h: 150 };
export const DRAWER = { x: 520, y: 520, w: 170, h: 70 };
export const CABINET = { x: 34, y: 150, w: 190, h: 470 };
export const DIAL = { x: 176, y: 378, r: 36 };
export const CALENDAR = { x: 256, y: 104, w: 170, h: 224 };
export const LAMP = { x: 640, y: 58 };
export const LINE = { y: 92, x0: 250, x1: 980 };
export const STRIPS = [
  { x: 448, w: 54, h: 84, tilt: -0.05, kind: 'test' },
  { x: 540, w: 50, h: 76, tilt: 0.04, kind: 'grey' },
  { x: 846, w: 56, h: 80, tilt: 0.03, kind: 'grey' },
];
export const ENLARGER = { x: 440, y: 220, w: 170, h: 248 };
export const EASEL = { x: 452, y: 440, w: 150, h: 26 };
export const TRAYS = [
  { id: 'dev', x: 622, y: 430, w: 112, label: '1 DEVELOPER', liquid: [214, 206, 176] },
  { id: 'stop', x: 742, y: 430, w: 112, label: '2 STOP', liquid: [222, 190, 70] },
  { id: 'fix', x: 862, y: 430, w: 112, label: '3 FIXER', liquid: [196, 214, 206] },
];
export const SHELF = { x: 704, y: 266, w: 236 };
export const DOOR = { x: 990, y: 112, w: 180, h: 500 };
export const KEYPAD = { x: 1188, y: 312, w: 76, h: 116 };
export const SWITCH = { x: 1198, y: 238, w: 44, h: 58 };

// Clickable places, front to back (the first hit wins).
export const HOTSPOTS = [
  { id: 'keypad', name: 'Door keypad', ...KEYPAD },
  { id: 'switch', name: 'Light switch', ...SWITCH },
  { id: 'dial', name: 'Cabinet dial lock', x: DIAL.x - 34, y: DIAL.y - 34, w: 68, h: 68 },
  { id: 'drawer', name: 'Bench drawer', ...DRAWER },
  { id: 'tray-dev', name: 'Developer tray', x: TRAYS[0].x, y: TRAYS[0].y - 6, w: TRAYS[0].w, h: 46 },
  { id: 'tray-stop', name: 'Stop bath tray', x: TRAYS[1].x, y: TRAYS[1].y - 6, w: TRAYS[1].w, h: 46 },
  { id: 'tray-fix', name: 'Fixer tray', x: TRAYS[2].x, y: TRAYS[2].y - 6, w: TRAYS[2].w, h: 46 },
  { id: 'enlarger', name: 'Enlarger', ...ENLARGER },
  { id: 'shelf', name: 'Chemical shelf', x: SHELF.x, y: SHELF.y - 106, w: SHELF.w, h: 118 },
  { id: 'calendar', name: 'Wall calendar', ...CALENDAR },
  { id: 'strips', name: 'Drying line', x: LINE.x0 + 160, y: LINE.y - 6, w: LINE.x1 - LINE.x0 - 160, h: 100 },
  { id: 'cabinet', name: 'Steel cabinet', ...CABINET },
  { id: 'door', name: 'Door', ...DOOR },
];

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}
