// Making the print, part two: developer, stop bath, fixer, in that order. The image comes up in the developer;
// until the fixer has had its time, white light blackens the sheet. The tongs also fish the key out of the stop bath.
import { SAY, LOOK } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from '../core/say.js';
import { progress } from '../core/roomState.js';
import { addItem, removeItem } from '../inventory/items.js';

export const DEVELOP_SECONDS = 4;
export const FIX_SECONDS = 2.5;

export function useOnTray(s, tray, item, now) {
  if (tray === 'stop' && s.keyInBath && (item === 'tongs' || !item)) {
    if (!item) { say(s, s.light === 'white' ? SAY.noHands : LOOK.trayDark, now); return; }
    if (s.light === 'red') { say(s, SAY.tongsBlind, now); return; }
    s.keyInBath = false;
    addItem(s, 'key');
    sfx.splash();
    say(s, SAY.gotKey, now);
    progress(s, now);
    return;
  }
  if (item === 'exposed') {
    if (tray !== 'dev') { say(s, SAY.devFirst, now); return; }
    removeItem(s, 'exposed');
    s.sheet = { tray: 'dev', t: 0, developed: 0 };
    sfx.splash();
    say(s, SAY.intoDev, now);
    progress(s, now);
    return;
  }
  if (s.sheet && !item) {
    moveSheet(s, tray, now);
    return;
  }
  if (item) { say(s, SAY.noUse, now); return; }
  say(s, s.light === 'white' ? LOOK.trayEmpty : LOOK.trayDark, now);
}

// Clicking the next tray (or the one holding the sheet, once it is ready) moves the sheet along.
function moveSheet(s, tray, now) {
  const sh = s.sheet;
  if (sh.tray === 'dev') {
    if (tray === 'fix') { say(s, SAY.stopFirst, now); return; }
    if (tray === 'stop' || (tray === 'dev' && sh.developed >= 1)) {
      if (sh.developed < 1) { say(s, 'Not yet. Let the image come up.', now); return; }
      Object.assign(sh, { tray: 'stop', t: 0 });
      sfx.splash();
      say(s, SAY.intoStop, now);
      progress(s, now);
    }
    return;
  }
  if (sh.tray === 'stop') {
    if (tray === 'fix' || tray === 'stop') {
      Object.assign(sh, { tray: 'fix', t: 0 });
      sfx.splash();
      say(s, SAY.intoFix, now);
      progress(s, now);
    }
    return;
  }
  if (sh.tray === 'fix' && tray === 'fix') {
    if (sh.t < FIX_SECONDS) { say(s, 'Give the fixer a moment more.', now); return; }
    s.sheet = null;
    s.print = true;
    addItem(s, 'print');
    s.closeup = 'print';
    sfx.pick();
    say(s, SAY.printFixed, now);
    progress(s, now);
  }
}

// Called every frame: the image develops, and white light ruins anything not yet fixed.
export function tickChemistry(s, dt, now) {
  const sh = s.sheet;
  if (sh) {
    sh.t += dt;
    if (sh.tray === 'dev') {
      const was = sh.developed;
      sh.developed = Math.min(1, sh.t / DEVELOP_SECONDS);
      if (was < 1 && sh.developed >= 1) say(s, SAY.devUp, now);
    }
  }
  if (s.light !== 'white') return;
  const unfixed = sh && !(sh.tray === 'fix' && sh.t >= FIX_SECONDS);
  if (unfixed || s.inventory.includes('exposed')) {
    s.sheet = unfixed ? null : s.sheet;
    removeItem(s, 'exposed');
    s.wasted += 1;
    s.fogFlash = now;
    sfx.fog();
    say(s, SAY.printFogged, now);
    progress(s, now);
  }
}
