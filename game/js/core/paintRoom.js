// One frame of the darkroom: the room painted in its true colours, then lit by whichever light is on,
// then the HUD and the inventory on top, unlit so they always read.
import { ROOM_W, ROOM_H } from '../room/layout.js';
import { paintWall } from '../room/paintWall.js';
import { paintDryingLine } from '../room/paintDryingLine.js';
import { paintCalendar } from '../room/paintCalendar.js';
import { paintShelf } from '../room/paintShelf.js';
import { paintCabinet } from '../room/paintCabinet.js';
import { paintDoor, paintDoorGlow } from '../room/paintDoor.js';
import { paintBench } from '../room/paintBench.js';
import { paintEnlarger, paintExposureBeam } from '../room/paintEnlarger.js';
import { paintTrays } from '../room/paintTrays.js';
import { applyRoomLight } from '../light/roomLight.js';
import { paintCloseup, paintCloseupCaption } from '../ui/closeups.js';
import { paintRoomHud, paintHoverOutline } from '../ui/roomHud.js';
import { paintInventoryBar } from '../inventory/inventoryBar.js';
import { isStalled } from '../hints/stallHint.js';
import { paintProps, paintLitAccents } from '../room/paintProps.js';
import { paintLookAround, lookAroundAlpha } from '../ui/lookAround.js';
import { paintDarkroomLog } from '../ui/darkroomLog.js';
import { paintDebrief } from '../ending/escapeDebrief.js';

export function paintLitRoom(sctx, s, clock) {
  paintWall(sctx);
  paintDryingLine(sctx, clock);
  paintCalendar(sctx);
  paintShelf(sctx);
  paintCabinet(sctx, s);
  paintDoor(sctx, s, clock);
  paintBench(sctx, s);
  paintEnlarger(sctx, s);
  paintTrays(sctx, s, clock);
  paintProps(sctx, s);
  paintCloseup(sctx, s, clock);
  applyRoomLight(sctx, s, clock);
  paintExposureBeam(sctx, s);
  if (!s.closeup) paintDoorGlow(sctx, s, clock);
  paintLitAccents(sctx, s, clock);
  // a sheet fogging: the room flashes pale for a moment
  if (s.fogFlash && clock - s.fogFlash < 0.6) {
    sctx.fillStyle = `rgba(255,255,250,${0.5 * (1 - (clock - s.fogFlash) / 0.6)})`;
    sctx.fillRect(0, 0, ROOM_W, ROOM_H);
  }
}

export function paintFrame(ctx, scene, s, hover, clock, lookHeld = false) {
  paintLitRoom(scene.getContext('2d'), s, clock);
  ctx.drawImage(scene, 0, 0);
  paintHoverOutline(ctx, hover);
  paintCloseupCaption(ctx, s);
  paintLookAround(ctx, s, lookAroundAlpha(s, lookHeld, clock));
  paintDarkroomLog(ctx, s);
  paintRoomHud(ctx, s, hover, clock);
  paintInventoryBar(ctx, s, isStalled(s, clock), clock);
  paintDebrief(ctx, s, clock);
}
