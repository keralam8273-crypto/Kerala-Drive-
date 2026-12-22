// File: js/core/world-transitions.js
// Seamless Water-to-Boat / Land-to-Car transitions with visible approaching rescue boat/ship 3D mesh
import * as THREE from 'three';
import { createBlackTintedGlassMaterial } from '../vehicles/base-physics.js';

function createRescueBoatMesh() {
  const g = new THREE.Group();
  const hull = new THREE.Mesh(
    new THREE.BoxGeometry(2.8, 0.9, 7.6),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.35, metalness: 0.25 })
  );
  hull.position.y = 0.25;
  const stripe = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.22, 7.4),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.3 })
  );
  stripe.position.y = 0.48;
  const cabin = new THREE.Mesh(
    new THREE.BoxGeometry(2.1, 1.25, 3.2),
    new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.35 })
  );
  cabin.position.set(0, 1.25, -0.4);
  const win = new THREE.Mesh(new THREE.BoxGeometry(2.16, 0.56, 2.7), createBlackTintedGlassMaterial());
  win.position.set(0, 1.4, -0.4);
  g.add(hull, stripe, cabin, win);
  return g;
}

export function createWorldTransitions(callbacks, scene = null) {
  let state = 'normal'; // 'normal' | 'sinking' | 'boarding_ready' | 'ashore_ready'
  let sinkProgress = 0;
  let rescueBoat = null;
  let boatPos = new THREE.Vector3();

  function removeRescueBoat() {
    if (rescueBoat && scene) {
      scene.remove(rescueBoat);
      rescueBoat.traverse((o) => {
        if (o.geometry) o.geometry.dispose();
        if (o.material) o.material.dispose();
      });
    }
    rescueBoat = null;
  }

  function reset() {
    state = 'normal';
    sinkProgress = 0;
    removeRescueBoat();
  }

  function isInPond(pos, ponds) {
    if (!ponds) return false;
    for (let i = 0; i < ponds.length; i++) {
      const p = ponds[i];
      if (Math.hypot(pos.x - p.x, pos.z - p.z) < (p.r || 12)) return true;
    }
    return false;
  }

  function update(vehicleState, biomeId, dt, ponds = null) {
    if (vehicleState.spec.isAir || vehicleState.spec.isTrain) {
      if (state !== 'normal') {
        reset();
        callbacks.onClearPrompt?.();
      }
      return;
    }

    const isSeaBiome = biomeId === 'sea-side' || biomeId === 'backwater-village' || biomeId === 'harbour';
    const waterEdgeX = isSeaBiome ? -18 : -160;
    const isBoat = !!vehicleState.spec.isBoat;
    const enteredWater = (isSeaBiome && vehicleState.position.x < waterEdgeX) || isInPond(vehicleState.position, ponds);

    if (!isBoat && enteredWater) {
      if (state === 'normal') {
        state = 'sinking';
        sinkProgress = 0;
        if (scene && !rescueBoat) {
          rescueBoat = createRescueBoatMesh();
          boatPos.set(vehicleState.position.x - 18, -0.15, vehicleState.position.z - 12);
          rescueBoat.position.copy(boatPos);
          scene.add(rescueBoat);
        }
        callbacks.onNotify?.('Water Entry', 'Vehicle entered water. A Boat is approaching nearby.');
      }

      if (state === 'sinking' || state === 'boarding_ready') {
        sinkProgress = Math.min(1, sinkProgress + dt * 0.42);
        vehicleState.speed *= Math.max(0.75, 1 - dt * 2.2);
        vehicleState.position.y = -sinkProgress * 1.15;

        // Smoothly drive approaching rescue boat right beside player
        if (rescueBoat) {
          const tx = vehicleState.position.x - 5.2;
          const tz = vehicleState.position.z + 1.5;
          boatPos.x += (tx - boatPos.x) * (1 - Math.exp(-1.4 * dt));
          boatPos.z += (tz - boatPos.z) * (1 - Math.exp(-1.4 * dt));
          boatPos.y = -0.15 + Math.sin(performance.now() * 0.003) * 0.09;
          rescueBoat.position.copy(boatPos);
          rescueBoat.rotation.y = Math.atan2(tx - boatPos.x, tz - boatPos.z);
        }

        if (state === 'sinking' && sinkProgress > 0.45) {
          state = 'boarding_ready';
          callbacks.onPrompt?.('Boat arrived alongside.', 'Board Boat', () => {
            reset();
            callbacks.onBoardShip?.();
          });
        }
      }
    } else if (isBoat && !enteredWater && vehicleState.position.x > (isSeaBiome ? -15 : -155)) {
      if (state === 'normal') {
        state = 'ashore_ready';
        vehicleState.speed *= 0.45;
        callbacks.onPrompt?.('Shoreline reached. Car waiting on road.', 'Switch to Car', () => {
          reset();
          callbacks.onReturnToCar?.();
        });
      }
    } else if (!isBoat && state !== 'normal' && !enteredWater) {
      reset();
      vehicleState.position.y = 0;
      callbacks.onClearPrompt?.();
    } else if (isBoat && state === 'ashore_ready' && enteredWater) {
      reset();
      callbacks.onClearPrompt?.();
    }
  }

  return { update, reset, getState: () => state };
}
