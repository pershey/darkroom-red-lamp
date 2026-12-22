// Fixed moments of a real playthrough, reached by ?shot=<name>, for the screenshots in screenshots/.
// Each one is set up by the game's own state and painted by the game's own code.
import { addItem } from '../inventory/items.js';

export const SHOT_TIME = 12.4;

// How far into a playthrough each moment falls (seconds), so the clock on screen reads as it would.
const ELAPSED = { cover: 192, calendar: 48, white: 245, last: 548, door: 580, escape: 600 };

export function setUpShot(s, name) {
  s.startedAt = SHOT_TIME - (ELAPSED[name] ?? 0);
  s.lastProgressAt = SHOT_TIME - 19;
  if (name === 'cover') {
    // red light: the pencil rings read black, the cabinet is open, the key from the stop bath is in hand
    open(s, { cabinet: true, key: true });
    s.sawRings = true;
    s.dial = [2, 4, 7];
    s.selected = 'key';
    s.showTags = true; // Space held: look around
    s.message = { text: 'Three pencil rings - 2, 4, 7 - opened the cabinet. Now the key from the stop bath.', at: SHOT_TIME - 0.5 };
  } else if (name === 'white') {
    open(s, { cabinet: true });
    s.light = 'white';
    s.dial = [2, 4, 7];
    s.selected = 'tongs';
    s.hover = 'tray-stop';
    s.showTags = true; // Space held: look around
    s.message = { text: 'White bulb: the stop bath turns clear. Something brass lies on the bottom.', at: SHOT_TIME - 0.5 };
  } else if (name === 'calendar') {
    open(s, {});
    s.closeup = 'calendar';
    s.sawRings = true;
    s.message = { text: 'Under the safelight, three of the rings turn black: pencil, not print.', at: SHOT_TIME - 0.5 };
  } else if (name === 'door') {
    open(s, { cabinet: true, key: true, drawer: true });
    s.negativeInDrawer = false;
    s.carrier = true;
    s.print = true;
    addItem(s, 'print');
    s.closeup = 'keypad';
    s.light = 'white';
    s.keypad = '13';
    s.dial = [2, 4, 7];
    s.message = { text: 'Tall, cone, flask, jug - as they stood in the photograph.', at: SHOT_TIME - 0.5 };
  } else if (name === 'last') {
    // white light, late in the chain: two locks open, the print fixed and in hand, only the door left
    open(s, { cabinet: true, key: true, drawer: true });
    s.negativeInDrawer = false;
    s.carrier = true;
    s.print = true;
    addItem(s, 'print');
    s.light = 'white';
    s.dial = [2, 4, 7];
    s.selected = 'print';
    s.hover = 'keypad';
    s.showTags = true;
    s.message = { text: 'The print remembers how the shelf stood. The shelf has been moved since.', at: SHOT_TIME - 0.5 };
  } else if (name === 'escape') {
    open(s, { cabinet: true, key: true, drawer: true });
    s.negativeInDrawer = false;
    s.carrier = true;
    s.print = true;
    addItem(s, 'print');
    s.doorOpen = true;
    s.finishedAt = SHOT_TIME - 3;
    s.startedAt = s.finishedAt - 431;
    s.hintsUsed = 0;
    s.wasted = 1;
  }
}

function open(s, { cabinet, key, drawer }) {
  if (cabinet) {
    s.cabinetOpen = true;
    s.cabinetTaken = { tongs: true, paper: true };
    addItem(s, 'tongs');
    addItem(s, 'paper');
  }
  if (key) s.keyInBath = false;
  if (key && !drawer) addItem(s, 'key');
  if (drawer) s.drawerOpen = true;
}
