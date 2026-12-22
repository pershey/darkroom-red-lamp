// The darkroom log, pinned over the cabinet at the top left (J hides it): the chain of steps the room asks for, in order.
// Done steps are struck through, the one you are on is in gold, and the ones ahead stay undeveloped until you reach them.
import { LOG_STEPS } from '../story/roomLines.js';
import { currentStage } from '../core/roomState.js';
import { BRASS, brassPlate } from './brassPanel.js';

export const LOG_PANEL = { x: 12, y: 142, w: 214, h: 180 };

export function paintDarkroomLog(ctx, s) {
  if (s.logHidden || s.closeup || s.doorOpen) return;
  const { x, y, w, h } = LOG_PANEL;
  const at = LOG_STEPS.findIndex(([stage]) => stage === currentStage(s));
  ctx.save();
  brassPlate(ctx, x, y, w, h, { r: 8 });
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillStyle = BRASS.gold;
  ctx.font = `bold 12px ${BRASS.serif}`;
  ctx.fillText('DARKROOM LOG', x + 14, y + 17);
  ctx.textAlign = 'right';
  ctx.fillStyle = BRASS.text;
  ctx.font = `12px ${BRASS.serif}`;
  ctx.fillText(`${at}/${LOG_STEPS.length} · J`, x + w - 10, y + 17);
  ctx.fillStyle = BRASS.rim;
  ctx.fillRect(x + 12, y + 29, w - 24, 1);
  ctx.textAlign = 'left';
  LOG_STEPS.forEach(([, text], i) => {
    const ly = y + 40 + i * 15.5;
    if (i < at) {
      ctx.fillStyle = BRASS.open;
      ctx.font = `bold 12px ${BRASS.serif}`;
      ctx.fillText('✓', x + 12, ly);
      ctx.fillStyle = BRASS.dim;
      ctx.font = `12px ${BRASS.serif}`;
      ctx.fillText(text, x + 28, ly, w - 38);
      const tw = ctx.measureText(text).width;
      ctx.fillRect(x + 28, ly, Math.min(tw, w - 38), 1);
    } else if (i === at) {
      ctx.fillStyle = BRASS.gold;
      ctx.font = `bold 13px ${BRASS.serif}`;
      ctx.fillText('▸', x + 12, ly);
      ctx.fillText(text, x + 28, ly, w - 38);
    } else {
      ctx.fillStyle = 'rgba(143,154,160,0.55)';
      ctx.font = `italic 12px ${BRASS.serif}`;
      ctx.fillText('☐', x + 12, ly);
      ctx.fillText('· · · undeveloped', x + 28, ly);
    }
  });
  ctx.restore();
}
