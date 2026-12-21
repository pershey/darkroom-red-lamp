// Lock 2: the bench drawer. The brass key from the stop bath opens it; the last roll of negatives is inside.
import { SAY, LOOK } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from '../core/say.js';
import { progress } from '../core/roomState.js';
import { addItem, removeItem } from '../inventory/items.js';

export function useOnDrawer(s, item, now) {
  if (s.drawerOpen) {
    if (s.negativeInDrawer) {
      s.negativeInDrawer = false;
      addItem(s, 'negative');
      sfx.pick();
      say(s, SAY.gotNegative, now);
      progress(s, now);
    } else say(s, LOOK.drawerOpen, now);
    return;
  }
  if (item === 'key') {
    s.drawerOpen = true;
    removeItem(s, 'key');
    sfx.keyTurn();
    say(s, SAY.drawerOpen, now);
    progress(s, now);
    return;
  }
  say(s, item ? SAY.noUse : LOOK.drawer, now);
}
