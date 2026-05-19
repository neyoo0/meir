import { state } from './game-state.js';

const keys = new Set();

export function initInput() {
  window.addEventListener('keydown', (e) => { keys.add(e.code); });
  window.addEventListener('keyup',   (e) => { keys.delete(e.code); });

  let touchStartX = 0;
  let touchStartY = 0;

  window.addEventListener('touchstart', (e) => {
    touchStartX = e.touches[0].clientX;
    touchStartY = e.touches[0].clientY;
  }, { passive: true });

  window.addEventListener('touchmove', (e) => {
    if (!state.inputEnabled) return;
    const dx = (e.touches[0].clientX - touchStartX) / 60;
    const dy = (e.touches[0].clientY - touchStartY) / 60;

    // 上スワイプ→左、下スワイプ→右
    state.tilt.x = Math.max(-1, Math.min(1, dy));

    // 右スワイプ→下、左スワイプ→上
    state.tilt.z = Math.max(-1, Math.min(1, -dx));
  }, { passive: true });

  window.addEventListener('touchend', () => {
    state.tilt.x = 0;
    state.tilt.z = 0;
  }, { passive: true });
}

export function updateInput() {
  if (!state.inputEnabled) {
    state.tilt.x = 0;
    state.tilt.z = 0;
    return;
  }

  const step = state.physics.tiltStep;
  const max  = state.physics.tiltClamp;
  const ret  = state.physics.tiltReturn;

  const up    = keys.has('KeyW') || keys.has('ArrowUp');
  const down  = keys.has('KeyS') || keys.has('ArrowDown');
  const left  = keys.has('KeyA') || keys.has('ArrowLeft');
  const right = keys.has('KeyD') || keys.has('ArrowRight');

  let tx = state.tilt.x;
  let tz = state.tilt.z;

  if (up)    tx -= step;
  if (down)  tx += step;
  if (left)  tz += step;
  if (right) tz -= step;

  if (!up   && !down)  tx *= (1 - ret);
  if (!left && !right) tz *= (1 - ret);

  state.tilt.x = Math.max(-max, Math.min(max, tx));
  state.tilt.z = Math.max(-max, Math.min(max, tz));
}