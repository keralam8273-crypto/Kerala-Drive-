// File: js/environment/night-sky.js
// Dedicated Night Sky: twinkling starfield (THREE.Points), detailed procedural
// crescent/full Moon CanvasTexture disc with subtle halo, and soft moonlight illumination.
// Zero per-frame allocations; smoothly blended with lighting.js daylight factor.
import * as THREE from 'three';

function createMoonTexture(isCrescent = false) {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return null;

  ctx.clearRect(0, 0, size, size);
  const cx = size / 2;
  const cy = size / 2;
  const r = size * 0.34;

  // Soft outer lunar halo glow
  const halo = ctx.createRadialGradient(cx, cy, r * 0.65, cx, cy, size * 0.5);
  halo.addColorStop(0, 'rgba(219, 234, 254, 0.42)');
  halo.addColorStop(0.55, 'rgba(147, 197, 253, 0.14)');
  halo.addColorStop(1, 'rgba(147, 197, 253, 0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, size, size);

  // Main bright lunar disk
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  const bodyGrad = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.25, r * 0.1, cx, cy, r);
  bodyGrad.addColorStop(0, '#f8fafc');
  bodyGrad.addColorStop(0.7, '#dbeafe');
  bodyGrad.addColorStop(1, '#93c5fd');
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(0, 0, size, size);

  // Subtle lunar maria craters
  ctx.fillStyle = 'rgba(148, 163, 184, 0.24)';
  const craters = [
    [-0.25, -0.18, 0.20], [0.22, -0.26, 0.14], [0.10, 0.20, 0.22],
    [-0.32, 0.28, 0.12], [0.34, 0.08, 0.11],
  ];
  for (const [ox, oy, rr] of craters) {
    ctx.beginPath();
    ctx.arc(cx + ox * r, cy + oy * r, rr * r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Optional crescent phase shadow cutout
  if (isCrescent) {
    ctx.globalCompositeOperation = 'destination-out';
    ctx.beginPath();
    ctx.arc(cx + r * 0.42, cy - r * 0.12, r * 0.88, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  }
  ctx.restore();

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createNightSky(scene, opts = {}) {
  const starCount = opts.starCount || 480;
  const positions = new Float32Array(starCount * 3);
  const colors = new Float32Array(starCount * 3);
  const phases = new Float32Array(starCount);

  for (let i = 0; i < starCount; i++) {
    // Deterministic upper hemisphere distribution (no Math.random spikes across frames)
    const u = Math.sin(i * 12.9898 + 4.1414) * 43758.5453;
    const v = Math.sin(i * 78.233 + 1.2345) * 24634.6345;
    const fu = u - Math.floor(u);
    const fv = v - Math.floor(v);

    const theta = fu * Math.PI * 2;
    const elev = 0.12 + fv * (Math.PI * 0.46);
    const radius = 430;
    positions[i * 3] = Math.cos(elev) * Math.cos(theta) * radius;
    positions[i * 3 + 1] = Math.sin(elev) * radius;
    positions[i * 3 + 2] = Math.cos(elev) * Math.sin(theta) * radius;

    // Subtle cool-white / pale-amber star tints
    const tint = (i % 5 === 0) ? 0.92 : (i % 3 === 0) ? 0.97 : 1.0;
    colors[i * 3] = 0.86 + 0.14 * tint;
    colors[i * 3 + 1] = 0.90 + 0.10 * tint;
    colors[i * 3 + 2] = i % 5 === 0 ? 0.78 : 1.0;
    phases[i] = i * 0.73;
  }

  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  starGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

  const starMat = new THREE.PointsMaterial({
    size: 2.35,
    vertexColors: true,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
    sizeAttenuation: false,
  });
  const stars = new THREE.Points(starGeo, starMat);
  stars.frustumCulled = false;
  scene.add(stars);

  // Detailed procedural Moon sprite (subtle crescent/gibbous toggleable)
  const moonTex = createMoonTexture(!!opts.crescent);
  const moonMat = new THREE.SpriteMaterial({
    map: moonTex || undefined,
    color: 0xeef6ff,
    transparent: true,
    opacity: 0,
    depthWrite: false,
    fog: false,
  });
  const moonSprite = new THREE.Sprite(moonMat);
  moonSprite.scale.set(42, 42, 1);
  moonSprite.visible = false;
  scene.add(moonSprite);

  // Soft cool blue-white moonlight key light for night road readability
  const moonLight = new THREE.DirectionalLight(0x9ec5fe, 0);
  moonLight.castShadow = false;
  scene.add(moonLight);
  scene.add(moonLight.target);

  let twinkleTime = 0;

  function update(targetPos, sunElev, sunHoriz, daylight, dt = 0.016) {
    twinkleTime += dt;
    const nightWeight = THREE.MathUtils.clamp(1 - daylight * 1.45, 0, 1);

    // Keep starfield dome centered on player with zero allocations
    stars.position.set(targetPos.x, 0, targetPos.z);
    stars.visible = nightWeight > 0.02;
    if (stars.visible) {
      // Gentle collective atmospheric shimmer (zero buffer re-upload lag!)
      const shimmer = 0.88 + Math.sin(twinkleTime * 2.4) * 0.08 + Math.cos(twinkleTime * 3.7) * 0.04;
      starMat.opacity = nightWeight * shimmer;
      // Rotate star sky imperceptibly with time
      stars.rotation.y = twinkleTime * 0.002;
    }

    // Position Moon opposite the sun with smooth fade
    const moonElev = -sunElev;
    moonSprite.position.set(
      targetPos.x - sunHoriz * 300,
      Math.max(24, moonElev * 280),
      targetPos.z - 190
    );
    const moonAlpha = THREE.MathUtils.clamp((0.22 - sunElev) / 0.35, 0, 1);
    moonSprite.visible = moonAlpha > 0.02;
    moonMat.opacity = moonAlpha;

    // Soft moonlight illumination
    moonLight.position.set(targetPos.x - sunHoriz * 60, 72, targetPos.z - 40);
    moonLight.target.position.copy(targetPos);
    moonLight.intensity = nightWeight * 0.48;
  }

  return {
    stars,
    moonSprite,
    moonLight,
    update,
    dispose: () => {
      scene.remove(stars);
      scene.remove(moonSprite);
      scene.remove(moonLight);
      scene.remove(moonLight.target);
      starGeo.dispose();
      starMat.dispose();
      moonTex?.dispose();
      moonMat.dispose();
    },
  };
}
