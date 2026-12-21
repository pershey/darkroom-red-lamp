// The answers the room is built around, in one place so the clues and the locks always agree.

// Days the photographer ringed in blue pencil on the calendar. Read in calendar order they open the cabinet.
export const PENCIL_DAYS = [2, 4, 7];
export const DIAL_CODE = [2, 4, 7];

// The four bottles on the chemical shelf as they stand now (left to right), each with its number label.
export const SHELF_NOW = [
  { shape: 'flask', digit: 5, name: 'HYPO CLEAR' },
  { shape: 'jug', digit: 8, name: 'WETTING' },
  { shape: 'tall', digit: 1, name: 'METOL' },
  { shape: 'cone', digit: 3, name: 'ACETIC' },
];

// The order the last photograph shows them in (the night the photographer left).
export const SHELF_IN_PHOTO = ['tall', 'cone', 'flask', 'jug'];

export function doorCode() {
  return SHELF_IN_PHOTO.map((shape) => SHELF_NOW.find((b) => b.shape === shape).digit).join('');
}

export const MONTH = { name: 'NOVEMBER', firstWeekday: 5, days: 30 };
