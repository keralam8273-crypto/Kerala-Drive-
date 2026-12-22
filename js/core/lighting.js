// File: js/core/lighting.js
import * as THREE from 'three';

const _sunPos = new THREE.Vector3();

export function createLighting(scene) {
  const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.2);
  keyLight.position.set(60, 95, 45);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 10;
  keyLight.shadow.camera.far = 260;
  const d = 75;
  keyLight.shadow.camera.left = -d;
  keyLight.shadow.camera.right = d;
  keyLight.shadow.camera.top = d;
  keyLight.shadow.camera.bottom = -d;
  keyLight.shadow.bias = -0.0005;
  keyLight.shadow.normalBias = 0.03;
  scene.add(keyLight);
  scene.add(keyLight.target);

  const hemiLight = new THREE.HemisphereLight(0x93d0f5, 0x3f5e39, 0.95);
  hemiLight.position.set(0, 80, 0);
  scene.add(hemiLight);

  const rimLight = new THREE.DirectionalLight(0xbbe0ff, 0.55);
  rimLight.position.set(-40, 35, -60);
  scene.add(rimLight);

  // Sun disk sprite-less mesh
  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(14, 16, 12),
    new THREE.MeshBasicMaterial({ color: 0xfff3c4, fog: false })
  );
  scene.add(sunMesh);

  // Moon disk
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(9, 14, 10),
    new THREE.MeshBasicMaterial({ color: 0xdbeafe, fog: false })
  );
  scene.add(moonMesh);

  function update(targetPos, dayState, biomeFogColor, biomeFogDensity) {
    const angle = dayState.sunAngle;
    const sunElev = Math.sin(angle);
    const sunHoriz = Math.cos(angle);
    const radius = 320;

    _sunPos.set(
      targetPos.x + sunHoriz * radius,
      Math.max(-90, sunElev * radius),
      targetPos.z - 180
    );
    sunMesh.position.copy(_sunPos);
    sunMesh.visible = sunElev > -0.15;

    moonMesh.position.set(
      targetPos.x - sunHoriz * radius,
      Math.max(-90, -sunElev * radius),
      targetPos.z - 180
    );
    moonMesh.visible = sunElev < 0.1;

    // Track key light around player for sharp shadows
    keyLight.position.set(
      targetPos.x + sunHoriz * 85,
      Math.max(18, Math.abs(sunElev) * 110 + 18),
      targetPos.z + 40
    );
    keyLight.target.position.copy(targetPos);

    const daylight = THREE.MathUtils.clamp((sunElev + 0.12) / 0.55, 0, 1);
    const sunset = THREE.MathUtils.clamp(1 - Math.abs(sunElev - 0.08) / 0.25, 0, 1);

    keyLight.intensity = THREE.MathUtils.lerp(0.55, 2.3, daylight);
    keyLight.color.setHex(0xfff1d6).lerp(new THREE.Color(0xff9b54), sunset * 0.65);
    if (daylight < 0.15) {
      keyLight.color.setHex(0x90b4e8);
    }

    hemiLight.intensity = THREE.MathUtils.lerp(0.42, 1.0, daylight);
    const daySky = new THREE.Color(biomeFogColor);
    const duskSky = new THREE.Color(0xe08d63);
    const nightSky = new THREE.Color(0x0b1626);
    const skyColor = nightSky.clone().lerp(daySky, daylight).lerp(duskSky, sunset * 0.52);

    scene.background.copy(skyColor);
    scene.fog.color.copy(skyColor);
    scene.fog.density = biomeFogDensity * (daylight < 0.2 ? 1.18 : 1.0);
  }

  return { keyLight, hemiLight, rimLight, update };
}
