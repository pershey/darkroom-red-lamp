// Everything the room says to the player: what you see when you look, and what happens when you try.

export const TITLE = 'SAFELIGHT';
export const RULE = 'Every light hides something.';

export const LOOK = {
  cabinet: 'A steel cabinet. Its dial lock has three wheels.',
  cabinetOpen: 'The cabinet stands open.',
  calendar: 'November. Every day wears a printed blue ring.',
  strips: 'Test strips pegged to dry. One is pencilled: "LAST ROLL - frame 4. Print it."',
  shelf: 'Four bottles, each with a number on its label.',
  door: 'The door. A keypad beside it wants four digits. Tape on the door: "THE SHELF REMEMBERS."',
  enlarger: 'The enlarger. Its film carrier is empty.',
  drawer: 'The bench drawer is locked. A small brass keyhole.',
  drawerOpen: 'The drawer is open.',
  trayDark: 'The safelight glares on the bath. You cannot see the bottom.',
  trayLit: 'Under the white bulb the bath is clear. Something brass lies on the bottom.',
  trayEmpty: 'A shallow tray of chemistry.',
};

export const SAY = {
  lightRed: 'Red safelight. Blue pencil turns black; photo paper is safe.',
  lightWhite: 'White bulb. The baths turn clear - and any open paper will fog.',
  dialOpen: 'Clunk. The cabinet dial gives. Inside: steel tongs and a box of photo paper.',
  dialWrong: 'The wheels do not catch.',
  noHands: 'Not with bare hands. The stop bath stings.',
  tongsBlind: 'You poke about blind. The glare of the safelight hides the bottom.',
  gotKey: 'You fish a small brass key out of the stop bath.',
  drawerOpen: 'The key turns. In the drawer: a strip of negatives, "LAST ROLL".',
  gotNegative: 'You take the negative strip. Frame 4 is ringed.',
  negLoaded: 'Frame 4 goes into the enlarger carrier.',
  paperFogged: 'You open the paper in white light. The sheet greys over in a breath. Wasted.',
  paperLoaded: 'A fresh sheet on the easel, under red light.',
  needNegative: 'The carrier is empty. Nothing to print.',
  needPaper: 'No paper on the easel.',
  exposed: 'Click. The lamp burns for eight seconds. The sheet looks blank - the image is hidden in it.',
  devFirst: 'Nothing happens. The image has to come up in the developer first.',
  intoDev: 'Into the developer. Rock the tray...',
  devUp: 'The image is up. Into the stop bath, quickly.',
  intoStop: 'The stop bath halts the developer.',
  intoFix: 'Into the fixer. A minute and it is safe in any light.',
  printFixed: 'Fixed. You lift the print: the shelf, the night the photographer left.',
  printFogged: 'White light on an unfixed print. It blackens to nothing.',
  stopFirst: 'Stop bath first, or the developer keeps working.',
  keypadWrong: 'Buzz. Wrong code.',
  keypadOpen: 'The bolt slides back. The door opens on a lit corridor.',
  locked: 'Locked.',
  noUse: 'That does nothing here.',
};

export const HINTS = {
  calendar: 'Turn the light to the safelight (red) and look closely at the calendar. Pencil and print are not the same blue.',
  dial: 'The ringed days, read in calendar order, are three digits for the cabinet dial.',
  key: 'Something lies in the stop bath. The white bulb shows it; the tongs reach it.',
  drawer: 'Use the brass key on the bench drawer.',
  negative: 'Put the negative strip in the enlarger.',
  paper: 'Switch to red light BEFORE you open the photo paper, then load it on the easel.',
  expose: 'Click the enlarger to burn the image onto the sheet.',
  develop: 'Developer, then stop, then fixer - and keep the white bulb off until the print is fixed.',
  door: 'Compare the photograph with the shelf as it is now. The numbers on the labels, in the photo\'s order, open the door.',
};

// The one line at the top of the screen: what the room asks of you now.
export const OBJECTIVES = {
  calendar: 'Find what the safelight shows on the calendar',
  dial: 'Set the cabinet dial to the ringed days',
  key: 'Fish out what lies in the stop bath',
  drawer: 'Open the bench drawer with the brass key',
  negative: 'Load the last negative into the enlarger',
  paper: 'Load photo paper under red light only',
  expose: 'Expose the print with the enlarger',
  develop: 'Develop, stop, fix - in that order',
  door: 'Read the door code from the print and the shelf',
};

// The darkroom log in the corner: every step of the chain, in order, ticked off as it is done.
export const LOG_STEPS = [
  ['calendar', 'Pencil rings on the calendar'],
  ['dial', 'Cabinet dial · lock 1'],
  ['key', 'Key from the stop bath'],
  ['drawer', 'Bench drawer · lock 2'],
  ['negative', 'Negative into the enlarger'],
  ['paper', 'Paper on the easel, red light'],
  ['expose', 'Expose the print'],
  ['develop', 'Develop · stop · fix'],
  ['door', 'Door code · lock 3'],
];
