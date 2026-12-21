// Making the print, part one: load frame 4, lay a sheet on the easel (only under red light, or it fogs),
// then burn the image in with eight seconds of lamp.
import { SAY, LOOK } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from '../core/say.js';
import { progress } from '../core/roomState.js';
import { addItem, removeItem } from '../inventory/items.js';

export const EXPOSURE_SECONDS = 3;

export function useOnEnlarger(s, item, now) {
  if (s.exposing > 0) return;
  if (item === 'negative') {
    s.carrier = true;
    removeItem(s, 'negative');
    sfx.pick();
    say(s, SAY.negLoaded, now);
    progress(s, now);
    return;
  }
  if (item === 'paper') {
    if (s.easel) { say(s, SAY.paperLoaded, now); return; }
    if (s.light === 'white') {
      s.wasted += 1;
      s.fogFlash = now;
      sfx.fog();
      say(s, SAY.paperFogged, now);
      return;
    }
    s.easel = 'blank';
    sfx.pick();
    say(s, SAY.paperLoaded, now);
    progress(s, now);
    return;
  }
  if (item) { say(s, SAY.noUse, now); return; }
  // bare hand: take an exposed sheet, or press the timer button
  if (s.easel === 'exposed') {
    s.easel = null;
    addItem(s, 'exposed');
    sfx.pick();
    progress(s, now);
    return;
  }
  if (!s.carrier) { say(s, s.easel ? SAY.needNegative : LOOK.enlarger, now); return; }
  if (!s.easel) { say(s, SAY.needPaper, now); return; }
  s.exposing = EXPOSURE_SECONDS;
  sfx.lampOn();
  say(s, SAY.exposed, now);
}

// Called every frame: the lamp burns down, and white light fogs a sheet left lying on the easel.
export function tickEnlarger(s, dt, now) {
  if (s.exposing > 0) {
    s.exposing = Math.max(0, s.exposing - dt);
    if (s.exposing === 0) { s.easel = 'exposed'; progress(s, now); }
  }
  if (s.light === 'white' && s.easel) {
    s.easel = null;
    s.exposing = 0;
    s.wasted += 1;
    s.fogFlash = now;
    sfx.fog();
    say(s, SAY.paperFogged, now);
  }
}
