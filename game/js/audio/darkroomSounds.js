// Every sound in the room is made here with Web Audio, from oscillators and filtered noise: no files.

let ac = null;
let master = null;
let hum = null;

export function wakeAudio() {
  if (ac) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  ac = new Ctx();
  master = ac.createGain();
  master.gain.value = 0.5;
  master.connect(ac.destination);
  startRoomTone();
}

function noiseBuffer(seconds) {
  const b = ac.createBuffer(1, Math.floor(ac.sampleRate * seconds), ac.sampleRate);
  const d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return b;
}

function burst({ freq = 1200, q = 4, dur = 0.06, gain = 0.5, type = 'bandpass', at = 0 }) {
  if (!ac) return;
  const t = ac.currentTime + at;
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(dur + 0.02);
  const f = ac.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  f.Q.value = q;
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(g).connect(master);
  src.start(t);
}

function tone({ freq = 440, dur = 0.12, gain = 0.2, type = 'sine', slide = 0, at = 0 }) {
  if (!ac) return;
  const t = ac.currentTime + at;
  const o = ac.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  const g = ac.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.02);
}

// The low hum of the ventilation and the safelight transformer, under everything.
function startRoomTone() {
  const o = ac.createOscillator();
  o.type = 'sawtooth';
  o.frequency.value = 50;
  const f = ac.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 140;
  hum = ac.createGain();
  hum.gain.value = 0.035;
  o.connect(f).connect(hum).connect(master);
  o.start();
}

export const sfx = {
  dialTick: () => burst({ freq: 3200, q: 9, dur: 0.035, gain: 0.35 }),
  dialOpen: () => { burst({ freq: 700, q: 2, dur: 0.18, gain: 0.7 }); tone({ freq: 140, dur: 0.25, gain: 0.25, type: 'square', slide: 0.6 }); },
  keyBeep: () => tone({ freq: 1320, dur: 0.07, gain: 0.12, type: 'square' }),
  keyWrong: () => tone({ freq: 160, dur: 0.35, gain: 0.25, type: 'sawtooth' }),
  bolt: () => { burst({ freq: 500, q: 1.5, dur: 0.3, gain: 0.8 }); tone({ freq: 90, dur: 0.4, gain: 0.3, type: 'square', slide: 0.5, at: 0.08 }); },
  switchSnap: () => { burst({ freq: 2400, q: 3, dur: 0.05, gain: 0.6 }); burst({ freq: 900, q: 2, dur: 0.08, gain: 0.3, at: 0.03 }); },
  splash: () => burst({ freq: 900, q: 0.8, dur: 0.45, gain: 0.45, type: 'lowpass' }),
  pick: () => burst({ freq: 1800, q: 2, dur: 0.07, gain: 0.35 }),
  keyTurn: () => { burst({ freq: 2600, q: 6, dur: 0.05, gain: 0.4 }); burst({ freq: 1100, q: 3, dur: 0.12, gain: 0.5, at: 0.09 }); },
  lampOn: () => tone({ freq: 100, dur: 2.9, gain: 0.08, type: 'sawtooth' }),
  fog: () => tone({ freq: 300, dur: 0.6, gain: 0.12, type: 'triangle', slide: 0.4 }),
  hint: () => { tone({ freq: 660, dur: 0.15, gain: 0.08 }); tone({ freq: 880, dur: 0.2, gain: 0.08, at: 0.12 }); },
  escape: () => [392, 494, 587, 784].forEach((f, i) => tone({ freq: f, dur: 0.5, gain: 0.1, type: 'triangle', at: i * 0.14 })),
};
