// File: js/traffic/npc-animation.js
// Smooth wheel spin, front-wheel steer angle, subtle body roll, brake lights & indicators
export function updateNpcAnimation(npc, dt, blinkOn, nightActive) {
  const mesh = npc.mesh;
  if (!mesh) return;

  // Wheel spin and front-wheel steering yaw
  npc.wheelSpin += npc.speed * dt * 1.45;
  const wheels = mesh.userData.wheels;
  if (wheels && wheels.length) {
    for (let i = 0; i < wheels.length; i++) {
      const wh = wheels[i];
      wh.rotation.x = npc.wheelSpin;
      // Front wheels are placed at positive local Z
      if (wh.position.z > 0) {
        wh.rotation.y = npc.steerAngle * 0.85;
      }
    }
  }

  // Subtle chassis roll on corners and slight pitch during braking/acceleration
  const body = mesh.userData.bodyGroup;
  if (body) {
    const speedFactor = Math.min(1, Math.abs(npc.speed) / 14);
    const targetRoll = -npc.steerAngle * speedFactor * 0.09;
    const targetPitch = npc.isBraking ? 0.022 : npc.isAccelerating ? -0.012 : 0;
    const damp = 1 - Math.exp(-7 * dt);
    body.rotation.z += (targetRoll - body.rotation.z) * damp;
    body.rotation.x += (targetPitch - body.rotation.x) * damp;
  }

  // Emissive lights only (zero dynamic SpotLight overhead on NPCs)
  const lr = mesh.userData.lightRefs;
  if (lr) {
    if (lr.beam && lr.beam.intensity !== 0) lr.beam.intensity = 0;
    if (lr.headMat) lr.headMat.emissiveIntensity = nightActive ? 1.85 : 0.25;
    if (lr.tailMat) {
      lr.tailMat.emissiveIntensity = npc.isBraking ? 2.5 : nightActive ? 1.15 : 0.35;
    }
    if (lr.brakeMat) {
      lr.brakeMat.emissiveIntensity = npc.isBraking ? 3.2 : nightActive ? 0.28 : 0.05;
    }
    const ind = npc.indicator || 'none';
    if (lr.indLeftMat) {
      lr.indLeftMat.emissiveIntensity = (ind === 'left' || ind === 'hazard') && blinkOn ? 2.6 : 0;
    }
    if (lr.indRightMat) {
      lr.indRightMat.emissiveIntensity = (ind === 'right' || ind === 'hazard') && blinkOn ? 2.6 : 0;
    }
  }
}
