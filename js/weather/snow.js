// File: js/weather/snow.js
import * as THREE from 'three';

export function createSnowSystem(scene) {
  const count = 650;
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 90;
    positions[i * 3 + 1] = Math.random() * 30;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 90;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.34,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const points = new THREE.Points(geo, mat);
  points.frustumCulled = false;
  points.visible = false;
  scene.add(points);

  let active = false;

  function setActive(v) {
    active = !!v;
    points.visible = active;
  }

  function update(targetPos, dt) {
    if (!active) return;
    points.position.set(targetPos.x, 0, targetPos.z);
    const attr = geo.attributes.position;
    for (let i = 0; i < count; i++) {
      let y = attr.getY(i) - 5.2 * dt;
      let x = attr.getX(i) + Math.sin(y * 0.4 + i) * 1.4 * dt;
      if (y < 0) y = 30;
      attr.setY(i, y);
      attr.setX(i, x);
    }
    attr.needsUpdate = true;
  }

  return { setActive, update };
}
