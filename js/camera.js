import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.165.0/build/three.module.js';
import { state } from './game-state.js';

const OFFSET = new THREE.Vector3(0, 12, 0);
const LERP_SPEED = 3.5;
const _targetPos  = new THREE.Vector3();
const _targetLook = new THREE.Vector3();

export function updateCamera(dt) {
  if (!state.ball.mesh || !state.camera) return;

  const ballPos = state.ball.mesh.position;
  const cam = state.camera;

  _targetPos.copy(ballPos).add(OFFSET);
  _targetLook.copy(ballPos);

  cam.position.lerp(_targetPos, LERP_SPEED * dt);
  cam.lookAt(_targetLook);
  cam.up.set(-1, 0, 0);
}