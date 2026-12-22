// File: js/weather/monsoon-rain.js
import * as THREE from 'three';

export function createMonsoonRain(scene) {
  const count = 900;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 1] = Math.random() * 34;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xcbe6f8,
    size: 0.24,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.visible = false;
  scene.add(points);

  let intensity = 0;

  function setIntensity(v) {
    intensity = Math.max(0, Math.min(1, v));
    points.visible = intensity > 0.04;
    mat.opacity = intensity * 0.72;
  }

  function update(targetPos, dt) {
    if (!points.visible) return;
    points.position.set(targetPos.x, 0, targetPos.z);
    const posAttr = geo.attributes.position;
    const fall = 38 * (0.6 + intensity * 0.6) * dt;
    for (let i = 0; i < count; i++) {
      let y = posAttr.getY(i) - fall;
      if (y < 0) y = 32;
      posAttr.setY(i, y);
    }
    posAttr.needsUpdate = true;
  }

  return { setIntensity, getIntensity: () => intensity, update };
}
