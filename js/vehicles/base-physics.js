// File: js/vehicles/base-physics.js
import * as THREE from 'three';
import { createPlateTexture } from '../core/procedural-loader.js';

// Shared solid black tinted glass material — strictly NO interiors or drivers visible
export function createBlackTintedGlassMaterial() {
  return new THREE.MeshPhysicalMaterial({
    color: 0x05070a,
    roughness: 0.08,
    metalness: 0.92,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    envMapIntensity: 1.35,
  });
}

export function createContactShadow(width, length) {
  const geo = new THREE.PlaneGeometry(width * 1.25, length * 1.15);
  const mat = new THREE.MeshBasicMaterial({
    color: 0x000000,
    transparent: true,
    opacity: 0.38,
    depthWrite: false,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.y = 0.03;
  return mesh;
}

export function createWheelAssembly(radius, width, rimColor = 0xcbd5e1) {
  const group = new THREE.Group();
  const tire = new THREE.Mesh(
    new THREE.CylinderGeometry(radius, radius, width, 16),
    new THREE.MeshStandardMaterial({ color: 0x16191d, roughness: 0.9, metalness: 0.05 })
  );
  tire.rotation.z = Math.PI / 2;
  tire.castShadow = true;
  group.add(tire);

  const rim = new THREE.Mesh(
    new THREE.CylinderGeometry(radius * 0.58, radius * 0.58, width + 0.03, 10),
    new THREE.MeshStandardMaterial({ color: rimColor, roughness: 0.25, metalness: 0.85 })
  );
  rim.rotation.z = Math.PI / 2;
  group.add(rim);
  group.userData.rimMesh = rim;
  return group;
}

export function attachPlates(group, plateText, halfLength, y = 0.65) {
  const tex = createPlateTexture(plateText);
  const mat = new THREE.MeshBasicMaterial({ map: tex });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.24), mat);
  front.position.set(0, y, halfLength + 0.03);
  group.add(front);

  const rear = new THREE.Mesh(new THREE.PlaneGeometry(0.95, 0.24), mat);
  rear.rotation.y = Math.PI;
  rear.position.set(0, y, -halfLength - 0.03);
  group.add(rear);
  group.userData.plates = [front, rear];
}

export function attachLights(group, halfWidth, halfLength, yFront = 0.85, yRear = 0.9) {
  const headMat = new THREE.MeshStandardMaterial({
    color: 0xfff8dc,
    emissive: 0xfff3b0,
    emissiveIntensity: 0.35,
    roughness: 0.15,
  });
  const tailMat = new THREE.MeshStandardMaterial({
    color: 0x991b1b,
    emissive: 0xef4444,
    emissiveIntensity: 0.4,
    roughness: 0.25,
  });
  const brakeMat = new THREE.MeshStandardMaterial({
    color: 0x7f1d1d,
    emissive: 0xff1f1f,
    emissiveIntensity: 0.08,
    roughness: 0.2,
  });
  const revMat = new THREE.MeshStandardMaterial({
    color: 0xe2e8f0,
    emissive: 0xffffff,
    emissiveIntensity: 0,
    roughness: 0.16,
  });
  const indLeftMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });
  const indRightMat = new THREE.MeshStandardMaterial({ color: 0x78350f, emissive: 0xf59e0b, emissiveIntensity: 0 });

  const hlL = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.22, 0.08), headMat);
  hlL.position.set(-halfWidth * 0.66, yFront, halfLength + 0.02);
  const hlR = hlL.clone();
  hlR.position.x = halfWidth * 0.66;
  group.add(hlL, hlR);

  const tlL = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.2, 0.08), tailMat);
  tlL.position.set(-halfWidth * 0.66, yRear, -halfLength - 0.02);
  const tlR = tlL.clone();
  tlR.position.x = halfWidth * 0.66;
  group.add(tlL, tlR);

  // Dedicated center high-mount & side brake lenses (flare bright red when braking)
  const brakeBar = new THREE.Mesh(new THREE.BoxGeometry(Math.min(0.95, halfWidth * 0.9), 0.08, 0.07), brakeMat);
  brakeBar.position.set(0, yRear + 0.24, -halfLength - 0.025);
  group.add(brakeBar);

  // Dedicated crisp white reverse-light lenses (glow bright white in R gear)
  const revL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.11, 0.08), revMat);
  revL.position.set(-halfWidth * 0.34, yRear - 0.02, -halfLength - 0.028);
  const revR = revL.clone();
  revR.position.x = halfWidth * 0.34;
  group.add(revL, revR);

  const indFL = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.09), indLeftMat);
  indFL.position.set(-halfWidth * 0.88, yFront - 0.04, halfLength + 0.03);
  const indRL = indFL.clone();
  indRL.position.z = -halfLength - 0.03;

  const indFR = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.14, 0.09), indRightMat);
  indFR.position.set(halfWidth * 0.88, yFront - 0.04, halfLength + 0.03);
  const indRR = indFR.clone();
  indRR.position.z = -halfLength - 0.03;

  group.add(indFL, indRL, indFR, indRR);

  const beam = new THREE.SpotLight(0xfff5d6, 0, 56, Math.PI / 5.2, 0.45, 1.3);
  beam.position.set(0, yFront + 0.2, halfLength + 0.2);
  beam.target.position.set(0, 0.2, halfLength + 24);
  group.add(beam);
  group.add(beam.target);

  group.userData.lightRefs = { headMat, tailMat, brakeMat, revMat, indLeftMat, indRightMat, beam };
}

/**
 * Adds realistic door seam lines, sculpted side door handles, and keyhole lock dots
 * while keeping windows solid glossy BLACK tinted with zero interiors visible.
 */
export function attachDoorDetails(group, halfWidth, yHandle = 0.88, frontZ = 0.35, rearZ = -0.68) {
  const seamMat = new THREE.MeshBasicMaterial({ color: 0x05070a, transparent: true, opacity: 0.72 });
  const handleMat = new THREE.MeshStandardMaterial({ color: 0xd1d5db, roughness: 0.2, metalness: 0.9 });
  const lockMat = new THREE.MeshStandardMaterial({ color: 0x111827, roughness: 0.3, metalness: 0.85 });

  for (const side of [-1, 1]) {
    const xFace = side * (halfWidth + 0.015);
    // Vertical door panel seams
    const zs = rearZ !== null ? [frontZ + 0.48, frontZ - 0.52, rearZ - 0.48] : [frontZ + 0.48, frontZ - 0.52];
    for (const sz of zs) {
      const seam = new THREE.Mesh(new THREE.BoxGeometry(0.01, 0.56, 0.018), seamMat);
      seam.position.set(xFace, yHandle - 0.14, sz);
      group.add(seam);
    }

    // Front & rear sculpted pull door handles + lock keyhole dot
    const handleZs = rearZ !== null ? [frontZ - 0.24, rearZ - 0.22] : [frontZ - 0.24];
    handleZs.forEach((hz, idx) => {
      const handle = new THREE.Mesh(new THREE.BoxGeometry(0.045, 0.042, 0.19), handleMat);
      handle.position.set(side * (halfWidth + 0.025), yHandle, hz);
      group.add(handle);
      if (idx === 0) {
        const lockDot = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.02, 8), lockMat);
        lockDot.rotation.z = Math.PI / 2;
        lockDot.position.set(side * (halfWidth + 0.026), yHandle - 0.005, hz - 0.12);
        group.add(lockDot);
      }
    });
  }
}

export function createVehicleState(spec) {
  return {
    spec,
    position: new THREE.Vector3(0, 0, 0),
    heading: 0,
    speed: 0, // m/s
    gear: 'D', // 'P' | 'R' | 'N' | 'D'
    steerAngle: 0,
    wheelSpin: 0,
    distance: 0,
    roadOffset: 0,
    fuel: 100,
    isReversing: false,
    lightsOn: false,
    indicator: 'none', // 'none' | 'left' | 'right' | 'hazard'
    underglowMesh: null,
  };
}

export function stepVehiclePhysics(state, input, mods, surfaceGrip, dt) {
  const { spec } = state;
  const gear = state.gear || 'D';
  const maxSpeedMs = ((spec.maxSpeedKmh || 100) * (mods.speedMult || 1)) / 3.6;
  const accel = (spec.accel || 10) * (mods.speedMult ? 0.7 + mods.speedMult * 0.3 : 1);
  const brakeForce = (spec.brake || 18) * (mods.brakeMult || 1);
  const grip = THREE.MathUtils.clamp((mods.tireGrip || 1.0) * surfaceGrip, 0.35, 1.5);

  // Strict P / R / N / D logic: Brake ONLY decelerates to 0 — NEVER auto-reverses!
  if (gear === 'P') {
    state.speed *= Math.exp(-8.5 * dt);
    if (Math.abs(state.speed) < 0.08) state.speed = 0;
  } else if (input.brake > 0) {
    if (Math.abs(state.speed) <= brakeForce * input.brake * grip * dt) {
      state.speed = 0;
    } else {
      state.speed -= Math.sign(state.speed) * brakeForce * input.brake * grip * dt;
    }
  } else if (input.reverse > 0 && (spec.isBoat || spec.isTrain)) {
    if (state.speed > 0) {
      state.speed = Math.max(0, state.speed - brakeForce * input.reverse * grip * dt);
    } else {
      state.speed -= (accel * 0.52) * input.reverse * grip * dt;
    }
  } else if (input.throttle > 0 && gear === 'D') {
    if (state.speed < 0) state.speed += brakeForce * input.throttle * dt;
    else state.speed += accel * input.throttle * grip * dt;
  } else if (input.throttle > 0 && gear === 'R') {
    if (state.speed > 0) state.speed -= brakeForce * input.throttle * dt;
    else state.speed -= (accel * 0.45) * input.throttle * grip * dt;
  } else {
    // Natural rolling resistance / drag (Neutral coasts more freely)
    const drag = gear === 'N' ? 0.45 : spec.isBoat ? 0.85 : 1.35;
    if (Math.abs(state.speed) < drag * dt) state.speed = 0;
    else state.speed -= Math.sign(state.speed) * drag * dt;
  }

  if (input.handbrake > 0) {
    state.speed *= Math.exp(-5.5 * dt);
  }

  state.speed = THREE.MathUtils.clamp(state.speed, -maxSpeedMs * 0.32, maxSpeedMs);
  state.isReversing = gear === 'R' || state.speed < -0.25;

  const targetSteer = input.steer * (spec.isTrain ? 0.08 : spec.isBoat ? 0.55 : 0.42);
  state.steerAngle = THREE.MathUtils.lerp(state.steerAngle, targetSteer, 1 - Math.exp(-9 * dt));

  if (Math.abs(state.speed) > 0.15) {
    const dir = state.speed >= 0 ? 1 : -1;
    const turnRate = spec.isTrain ? 0.12 : spec.isBoat ? 0.9 : 1.85;
    const speedFactor = THREE.MathUtils.clamp(Math.abs(state.speed) / 8, 0.2, 1.15);
    state.heading += state.steerAngle * turnRate * speedFactor * grip * dir * dt;
  }

  const dx = Math.sin(state.heading) * state.speed * dt;
  const dz = Math.cos(state.heading) * state.speed * dt;
  state.position.x += dx;
  state.position.z += dz;
  state.distance += Math.hypot(dx, dz);
  state.wheelSpin += state.speed * dt * 1.6;

  // Fuel / EV drain
  if (Math.abs(state.speed) > 1) {
    state.fuel = Math.max(0, state.fuel - Math.abs(state.speed) * 0.0045 * dt);
  }
}
