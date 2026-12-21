// The hint lamp: dark while you are making progress, it starts to glow once the room has stalled
// (no step forward for STALL_SECONDS). Then one click gives one hint for the step you are on.
import { HINTS } from '../story/roomLines.js';
import { sfx } from '../audio/darkroomSounds.js';
import { say } from '../core/say.js';
import { currentStage } from '../core/roomState.js';

export const STALL_SECONDS = 60;

export function isStalled(s, now) {
  return !s.doorOpen && now - s.lastProgressAt >= STALL_SECONDS;
}

export function askHint(s, now) {
  if (!isStalled(s, now)) {
    const left = Math.ceil(STALL_SECONDS - (now - s.lastProgressAt));
    say(s, `The hint lamp is dark. Keep looking - it lights if you are stuck (${left}s).`, now);
    return;
  }
  s.hintsUsed += 1;
  s.lastProgressAt = now;
  sfx.hint();
  say(s, `HINT: ${HINTS[currentStage(s)]}`, now);
}
