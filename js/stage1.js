import { state } from './game-state.js';
import { resetBallToStart } from './physics.js';
import { showScreen, showClearScreen } from './ui.js';

export function initStage1() {
  resetBallToStart();
  state.isCleared    = false;
  state.timerRunning = false;
  state.elapsedTime  = 0;
  state.inputEnabled = false;
}

export function checkGoal() {
  if (state.isCleared) return;
  if (!state.goalPosition || !state.ball.mesh) return;

  const dist = state.ball.mesh.position.distanceTo(state.goalPosition);
  if (dist < state.goalRadius) {
    state.isCleared    = true;
    state.timerRunning = false; // タイマー停止
    state.inputEnabled = false; // 操作無効化

    setTimeout(() => {
      showClearScreen(); // タイム表示してクリア画面へ
    }, 600);
  }
}