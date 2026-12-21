// SAFELIGHT: a darkroom escape. Every light hides something.
import { startDarkroom } from './core/darkroomLoop.js';

startDarkroom(document.getElementById('room'), new URLSearchParams(location.search).get('shot'));
