// File: js/traffic/ship-traffic.js
// Background ships, ferries, and boats cruising along the Arabian Sea / backwaters
import * as vShip from '../vehicles/ship.js';
import * as vSpeedboat from '../vehicles/speedboat.js';
import * as vRoro from '../vehicles/roro-ferry.js';

const VESSEL_DEFS = [
  { mod: vShip, offsetX: -98, speed: 6.5, dir: 1 },
  { mod: vRoro, offsetX: -62, speed: 5.2, dir: -1 },
  { mod: vSpeedboat, offsetX: -48, speed: 11.5, dir: 1 },
];

export function createShipTraffic(scene) {
  const vessels = [];

  for (let i = 0; i < VESSEL_DEFS.length; i++) {
    const def = VESSEL_DEFS[i];
    const mesh = def.mod.createVehicle();
    // Remove dynamic SpotLights on background marine traffic
    if (mesh.userData.lightRefs?.beam) {
      mesh.userData.lightRefs.beam.intensity = 0;
      mesh.userData.lightRefs.beam.visible = false;
    }
    mesh.position.set(def.offsetX, -0.18, i * 130 - 60);
    mesh.rotation.y = def.dir === 1 ? 0 : Math.PI;
    mesh.visible = false;
    scene.add(mesh);
    vessels.push({
      mesh,
      offsetX: def.offsetX,
      speed: def.speed,
      dir: def.dir,
      z: i * 130 - 60,
      bobPhase: i * 2.1,
    });
  }

  function update(playerZ, getRoadCenterX, coastalWeight, simTime, dt) {
    const showShips = coastalWeight > 0.45;
    for (let i = 0; i < vessels.length; i++) {
      const v = vessels[i];
      v.mesh.visible = showShips;
      if (!showShips) continue;

      v.z += v.speed * v.dir * dt;
      if (v.z > playerZ + 280) v.z = playerZ - 160;
      if (v.z < playerZ - 180) v.z = playerZ + 260;

      const x = getRoadCenterX(v.z) + v.offsetX;
      v.mesh.position.set(x, -0.2 + Math.sin(simTime * 1.4 + v.bobPhase) * 0.14, v.z);
      v.mesh.rotation.z = Math.sin(simTime * 1.1 + v.bobPhase) * 0.025;
      v.mesh.rotation.y = v.dir === 1 ? 0 : Math.PI;
    }
  }

  function resetAround(playerZ, getRoadCenterX) {
    for (let i = 0; i < vessels.length; i++) {
      const v = vessels[i];
      v.z = playerZ + i * 110 - 50;
      v.mesh.position.set(getRoadCenterX(v.z) + v.offsetX, -0.2, v.z);
    }
  }

  function dispose() {
    for (let i = 0; i < vessels.length; i++) {
      scene.remove(vessels[i].mesh);
    }
    vessels.length = 0;
  }

  return { update, resetAround, dispose };
}
