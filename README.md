# darkroom-red-lamp

[![make.fun · best-escape-room-game-20261221-1600](https://make.fun/badge/best-escape-room-game-20261221-1600.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![rank](https://make.fun/badge/best-escape-room-game-20261221-1600/pershey/darkroom-red-lamp/rank.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)
[![reward](https://make.fun/badge/best-escape-room-game-20261221-1600/pershey/darkroom-red-lamp/reward.svg)](https://make.fun/bounty/best-escape-room-game-20261221-1600?utm_source=github&utm_medium=readme&utm_campaign=best-escape-room-game-20261221-1600)

**SAFELIGHT** is a one-room escape game set in a photographer's darkroom, played with mouse and keyboard
in a desktop browser. It is plain static files with no library and no network request; every sound is
made with Web Audio.

The room's one rule: **every light hides something.** The red safelight turns blue pencil black and spares
the photo paper. The white bulb shows what lies at the bottom of the trays, and fogs any sheet that is not
yet fixed.

- One room in a single frame, three locks: the cabinet dial, the bench drawer, the door keypad
- A clue in plain sight: a calendar whose every day wears a printed blue ring, three of them pencil
- A real print to make: load frame 4, expose, then developer, stop bath and fixer, in that order
- A final code read from the photograph you made, compared with the shelf as it stands now
- A hint lamp that only lights once the room has stalled for a minute
- A debrief that grades your escape by hints, fogged sheets and wrong codes

Play it: `node serve.ts`, then open http://localhost:8080. Keys: L switches the light, H asks for a hint,
1-8 take an item in hand, Esc steps back, R plays again after you escape.

Hand it in: `mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts`.

MIT licensed.
