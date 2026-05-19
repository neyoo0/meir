export const state = {
  currentScreen: 'title',

  bgmVolume: 0.7,
  seVolume:  0.8,

  tilt: { x: 0, z: 0 },

  ball: {
    vx: 0,
    vz: 0,
    mesh: null,
    radius: 0.4,
  },

  scene:      null,
  camera:     null,
  renderer:   null,
  mazeModel:  null,
  ballModel:  null,

  colliders:    [],
  goalPosition: null,
  goalRadius:   2.0,
  startPosition: null,

  isPaused:     false,
  isCleared:    false,
  inputEnabled: false,  // カウントダウン中は false、操作開始で true

  timerRunning: false,
  elapsedTime:  0,

  physics: {
    accel:      8.0,
    friction:   0.982,
    bounce:     0.18,
    maxSpeed:   4.5,
    tiltStep:   0.20,
    tiltClamp:  1.0,
    tiltReturn: 0.12,
  },
};