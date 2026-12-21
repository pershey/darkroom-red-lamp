// What a click on each part of the room does, with or without the item in hand.
import { LOOK, SAY } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from './say.js';
import { progress } from './roomState.js';
import { addItem } from '../inventory/items.js';
import { useOnDrawer } from '../locks/benchDrawer.js';
import { useOnEnlarger } from '../darkroom/enlarger.js';
import { useOnTray } from '../darkroom/chemistry.js';

export function toggleLight(s, now) {
  s.light = s.light === 'red' ? 'white' : 'red';
  sfx.switchSnap();
  say(s, s.light === 'red' ? SAY.lightRed : SAY.lightWhite, now);
}

export function actOn(s, spot, now) {
  const item = s.selected;
  switch (spot) {
    case 'switch':
      toggleLight(s, now);
      return;
    case 'keypad':
    case 'door':
      if (item) { say(s, SAY.locked, now); return; }
      s.closeup = 'keypad';
      if (spot === 'door') say(s, LOOK.door, now);
      return;
    case 'dial':
    case 'cabinet':
      if (!s.cabinetOpen) {
        if (item) { say(s, SAY.locked, now); return; }
        s.closeup = 'dial';
        say(s, LOOK.cabinet, now);
        return;
      }
      takeFromCabinet(s, now);
      return;
    case 'calendar':
      s.closeup = 'calendar';
      if (s.light === 'red' && !s.sawRings) { s.sawRings = true; progress(s, now); }
      say(s, LOOK.calendar, now);
      return;
    case 'shelf':
      s.closeup = 'shelf';
      say(s, LOOK.shelf, now);
      return;
    case 'strips':
      say(s, LOOK.strips, now);
      return;
    case 'drawer':
      useOnDrawer(s, item, now);
      return;
    case 'enlarger':
      useOnEnlarger(s, item, now);
      return;
    case 'tray-dev':
    case 'tray-stop':
    case 'tray-fix':
      useOnTray(s, spot.slice(5), item, now);
      return;
    default:
  }
}

function takeFromCabinet(s, now) {
  const t = s.cabinetTaken;
  if (!t.tongs || !t.paper) {
    t.tongs = true;
    t.paper = true;
    addItem(s, 'tongs');
    addItem(s, 'paper');
    sfx.pick();
    say(s, 'You take the steel tongs and the box of photo paper. Open the box only under red light.', now);
    progress(s, now);
  } else say(s, LOOK.cabinetOpen, now);
}
