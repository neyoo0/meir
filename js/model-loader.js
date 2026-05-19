import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.165.0/build/three.module.js';
import { GLTFLoader } from 'https://cdn.jsdelivr.net/npm/three@0.165.0/examples/jsm/loaders/GLTFLoader.js';
import { state } from './game-state.js';

export function loadModels() {
  return new Promise((resolve, reject) => {
    const loader = new GLTFLoader();
    let loadedCount = 0;

    function tryResolve() {
      loadedCount++;
      if (loadedCount === 2) resolve();
    }

    // 迷路を読み込む
    loader.load(
      'models/迷路.glb',
      (gltf) => {
        const maze = gltf.scene;
        state.scene.add(maze);
        state.mazeModel = maze;

        // マテリアル調整・コライダー抽出
        maze.traverse((obj) => {
          if (!obj.isMesh) return;

          const name = obj.name || '';

          // _COL_ を含むメッシュ = 当たり判定用（表示したまま使う）
          if (name.includes('COL_')) {
  obj.updateWorldMatrix(true, false);
  const box = new THREE.Box3().setFromObject(obj);
  state.colliders.push(box);
  // マテリアルを強制的に見える色に
  obj.material = new THREE.MeshStandardMaterial({ color: 0xffffff });
  obj.castShadow = true;
  obj.receiveShadow = true;
  return;
}


          // ゴールマーカー
          if (name.includes('GOOL') || name.includes('GOAL')) {
            const center = new THREE.Vector3();
            new THREE.Box3().setFromObject(obj).getCenter(center);
            state.goalPosition = center.clone();
            obj.material = new THREE.MeshStandardMaterial({
              color: 0x00ffcc,
              emissive: 0x00ffcc,
              emissiveIntensity: 1.5,
              transparent: true,
              opacity: 0.5,
            });
            return;
          }

          // スタートマーカー
          if (name.includes('STATE') || name.includes('START')) {
            const center = new THREE.Vector3();
            new THREE.Box3().setFromObject(obj).getCenter(center);
            state.startPosition = center.clone();
            return;
          }

          // 通常メッシュ: シャドウ有効化
          obj.castShadow = true;
          obj.receiveShadow = true;
        });

        console.log(`[model-loader] Colliders: ${state.colliders.length}`);
        console.log(`[model-loader] Start:`, state.startPosition);
        console.log(`[model-loader] Goal:`, state.goalPosition);

        tryResolve();
      },
      undefined,
      reject
    );

    // ボールを読み込む
    loader.load(
      'models/ボール.glb',
      (gltf) => {
        const ball = gltf.scene;
        state.scene.add(ball);
        state.ball.mesh = ball;

        ball.traverse((obj) => {
          if (obj.isMesh) {
            obj.castShadow = true;
            obj.receiveShadow = false;
          }
        });

        // ボール発光エフェクト
        const glowGeo = new THREE.SphereGeometry(state.ball.radius * 1.3, 16, 16);
        const glowMat = new THREE.MeshBasicMaterial({
          color: 0x818cf8,
          transparent: true,
          opacity: 0.15,
          side: THREE.BackSide,
        });
        const glow = new THREE.Mesh(glowGeo, glowMat);
        ball.add(glow);

        tryResolve();
      },
      undefined,
      reject
    );
  });
}
