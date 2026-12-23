// File: js/core/lighting.js
import * as THREE from 'three';
import { createNightSky } from '../environment/night-sky.js';

const _sunPos = new THREE.Vector3();
const _daySky = new THREE.Color();
const _duskSky = new THREE.Color(0xe58a58);
const _nightSky = new THREE.Color(0x0b1626);
const _skyMix = new THREE.Color();
const _zenithDay = new THREE.Color(0x2c6eb5);
const _zenithNight = new THREE.Color(0x050c18);
const _zenithDusk = new THREE.Color(0x2e2d5a);
const _zenithMix = new THREE.Color();

export function createLighting(scene) {
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.3);
  keyLight.position.set(60, 95, 45);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(512, 512);
  keyLight.shadow.camera.near = 10;
  keyLight.shadow.camera.far = 200;
  const d = 55;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0008;
  scene.add(keyLight);
  scene.add(keyLight.target);

  const hemiLight = new THREE.HemisphereLight(0xa3d8ff, 0x3b5d33, 1.05);
  hemiLight.position.set(0, 80, 0);
  scene.add(hemiLight);

  const rimLight = new THREE.DirectionalLight(0xbbe0ff, 0.5);
  rimLight.position.set(-40, 35, -60);
  scene.add(rimLight);

  // Smooth procedural Sky Gradient Dome
  const skyUniforms = {
    topColor: { value: new THREE.Color(0x2c6eb5) },
    bottomColor: { value: new THREE.Color(0x9ecbe8) },
    offset: { value: 28 },
    exponent: { value: 0.68 },
  };
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(560, 20, 12),
    new THREE.ShaderMaterial({
      uniforms: skyUniforms,
      side: THREE.BackSide,
      depthWrite: false,
      fog: false,
      vertexShader: `
        varying vec3 vWorldPosition;
        void main() {
          vec4 worldPosition = modelMatrix * vec4(position, 1.0);
          vWorldPosition = worldPosition.xyz;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 topColor;
        uniform vec3 bottomColor;
        uniform float offset;
        uniform float exponent;
        varying vec3 vWorldPosition;
        void main() {
          float h = normalize(vWorldPosition + vec3(0.0, offset, 0.0)).y;
          gl_FragColor = vec4(mix(bottomColor, topColor, max(pow(max(h, 0.0), exponent), 0.0)), 1.0);
        }
      `,
    })
  );
  scene.add(skyDome);

  // Sun disk
  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(14, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false })
  );
  scene.add(sunMesh);

  // Dedicated Night Sky (twinkling starfield + detailed Moon + moonlight) with fault isolation
  let nightSky = null;
  try {
    nightSky = createNightSky(scene, { starCount: 480, crescent: false });
  } catch {
    nightSky = null;
  }

  function update(targetPos, dayState, biomeFogColor, biomeFogDensity, dt = 0.016) {
    const angle = dayState.sunAngle;
    const sunElev = Math.sin(angle);
    const sunHoriz = Math.cos(angle);
    const radius = 320;

    skyDome.position.set(targetPos.x, 0, targetPos.z);

    _sunPos.set(
      targetPos.x + sunHoriz * radius,
      Math.max(-90, sunElev * radius),
      targetPos.z - 180
    );
    sunMesh.position.copy(_sunPos);
    sunMesh.visible = sunElev > -0.15;

    const daylight = THREE.MathUtils.clamp((sunElev + 0.12) / 0.55, 0, 1);
    const sunset = THREE.MathUtils.clamp(1 - Math.abs(sunElev - 0.08) / 0.25, 0, 1);

    if (nightSky) {
      nightSky.update(targetPos, sunElev, sunHoriz, daylight, dt);
    }

    keyLight.position.set(
      targetPos.x + sunHoriz * 70,
      Math.max(18, Math.abs(sunElev) * 95 + 18),
      targetPos.z + 32
    );
    keyLight.target.position.copy(targetPos);

    keyLight.intensity = THREE.MathUtils.lerp(0.55, 2.35, daylight);
    keyLight.color.setHex(0xfff1d6).lerp(_duskSky, sunset * 0.58);
    if (daylight < 0.15) keyLight.color.setHex(0x90b4e8);

    hemiLight.intensity = THREE.MathUtils.lerp(0.45, 1.05, daylight);

    _daySky.set(biomeFogColor);
    _skyMix.copy(_nightSky).lerp(_daySky, daylight).lerp(_duskSky, sunset * 0.48);
    _zenithMix.copy(_zenithNight).lerp(_zenithDay, daylight).lerp(_zenithDusk, sunset * 0.55);

    skyUniforms.bottomColor.value.copy(_skyMix);
    skyUniforms.topColor.value.copy(_zenithMix);

    scene.background.copy(_skyMix);
    scene.fog.color.copy(_skyMix);
    scene.fog.density = Math.max(0.0022, biomeFogDensity * (daylight < 0.2 ? 1.15 : 1.05));
  }

  return { keyLight, hemiLight, rimLight, update };
}
