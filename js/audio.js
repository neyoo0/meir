import { state } from './game-state.js';

const bgmTracks = {
  title:    'BGM/タイトル.mp3',
  settings: 'BGM/設定.mp3',
  game:     'BGM/ステージ1.mp3',
  clear:    'BGM/クリア画面.mp3',
};

let currentBGM = null;
let currentBGMKey = null;
let hitAudio = null;
let hitCooldown = false;

export function initAudio() {
  hitAudio = new Audio('効果音/衝突音.mp3');
  hitAudio.volume = state.seVolume;
}

export function playBGM(key) {
  if (currentBGMKey === key) return;
  if (currentBGM) {
    currentBGM.pause();
    currentBGM.currentTime = 0;
  }
  const src = bgmTracks[key];
  if (!src) return;
  const audio = new Audio(src);
  audio.loop = true;
  audio.volume = state.bgmVolume;
  audio.play().catch(() => {});
  currentBGM = audio;
  currentBGMKey = key;
}

export function pauseBGM() {
  if (currentBGM) currentBGM.pause();
}

export function resumeBGM() {
  if (currentBGM) currentBGM.play().catch(() => {});
}

export function stopBGM() {
  if (currentBGM) {
    currentBGM.pause();
    currentBGM.currentTime = 0;
    currentBGM = null;
    currentBGMKey = null;
  }
}

export function setBGMVolume(v) {
  state.bgmVolume = v;
  if (currentBGM) currentBGM.volume = v;
}

export function setSEVolume(v) {
  state.seVolume = v;
  if (hitAudio) hitAudio.volume = v;
}

export function playSE(path) {
  const snd = new Audio(path);
  snd.volume = state.seVolume;
  snd.play().catch(() => {});
  return snd;
}

export function playHit(intensity = 1.0) {
  if (hitCooldown) return;
  if (!hitAudio) return;
  const snd = hitAudio.cloneNode();
  snd.volume = Math.min(1, state.seVolume * (0.5 + intensity * 0.5));
  snd.play().catch(() => {});
  hitCooldown = true;
  setTimeout(() => { hitCooldown = false; }, 120);
}

export function notifyWallExit() {}