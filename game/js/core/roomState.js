// The whole state of the darkroom: lights, locks, what you carry and where the sheet of paper is.

export function freshRoom(now = 0) {
  return {
    light: 'red', // 'red' safelight or 'white' bulb
    cabinetOpen: false,
    sawRings: false, // the calendar has been read close up under the safelight
    cabinetTaken: { tongs: false, paper: false },
    keyInBath: true,
    drawerOpen: false,
    negativeInDrawer: true,
    doorOpen: false,
    carrier: false, // the negative sits in the enlarger
    easel: null, // null | 'blank' | 'exposed'
    sheet: null, // the sheet in the chemistry: { tray: 'dev'|'stop'|'fix', t: seconds in it }
    print: false, // a fixed print has been made
    inventory: [],
    selected: null,
    dial: [0, 0, 0],
    keypad: '',
    closeup: null, // 'dial' | 'keypad' | 'calendar' | 'shelf' | 'print' | 'drawer' | 'strips'
    wasted: 0,
    hintsUsed: 0,
    tries: 0,
    startedAt: now,
    lastProgressAt: now,
    finishedAt: null,
    exposing: 0, // seconds of enlarger lamp left
    message: null, // { text, at }
    flash: 0,
    stage: 'calendar',
  };
}

// Which step of the chain the player is on: drives the hint and the case note.
export function currentStage(s) {
  if (!s.cabinetOpen) return s.sawRings ? 'dial' : 'calendar';
  if (s.keyInBath) return 'key';
  if (!s.drawerOpen) return 'drawer';
  if (s.negativeInDrawer && !s.inventory.includes('negative') && !s.carrier) return 'drawer';
  if (!s.carrier) return 'negative';
  if (!s.print && !s.easel && !s.sheet && !s.inventory.includes('exposed')) return 'paper';
  if (s.easel === 'blank') return 'expose';
  if (!s.print) return 'develop';
  return 'door';
}

export function progress(s, now) {
  s.lastProgressAt = now;
  s.stage = currentStage(s);
}

export function locksOpen(s) {
  return [s.cabinetOpen, s.drawerOpen, s.doorOpen];
}
