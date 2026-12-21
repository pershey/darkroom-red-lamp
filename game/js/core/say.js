// The line of narration under the room: what just happened, kept for a few seconds.

export function say(s, text, now) {
  s.message = { text, at: now };
}

export function currentLine(s, now) {
  if (!s.message) return null;
  const age = now - s.message.at;
  if (age > 7) return null;
  return { text: s.message.text, alpha: Math.min(1, (7 - age) / 0.8) };
}
