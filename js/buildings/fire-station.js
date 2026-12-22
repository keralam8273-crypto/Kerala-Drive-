// File: js/buildings/fire-station.js
// Kerala Fire & Rescue Services Station (ഫയർ സ്റ്റേഷൻ) with dual open apparatus bays,
// hose drying tower, bilingual signage, and a parked Fire Force truck
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';
import { createVehicle as createFireTruck } from '../vehicles/fire-truck.js';

export function buildFireStation() {
  const g = new THREE.Group();
  const wallMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.78 });
  const redMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.52 });
  const darkMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.75 });
  const bayFloorMat = new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.92 });
  const glassMat = new THREE.MeshPhysicalMaterial({ color: 0x05070a, roughness: 0.08, metalness: 0.9, clearcoat: 1.0 });

  // Paved station apron facing road
  const apron = new THREE.Mesh(new THREE.BoxGeometry(20, 0.14, 18), bayFloorMat);
  apron.position.set(0, 0.07, 1.0);
  apron.receiveShadow = true;
  g.add(apron);

  // Rear apparatus hall wall & red fascia roof
  const backWall = new THREE.Mesh(new THREE.BoxGeometry(17.5, 6.2, 1.2), wallMat);
  backWall.position.set(0, 3.1, -6.2);
  backWall.castShadow = true;
  g.add(backWall);

  const sideL = new THREE.Mesh(new THREE.BoxGeometry(1.1, 6.2, 11.5), wallMat);
  sideL.position.set(-8.2, 3.1, -1.0);
  sideL.castShadow = true;
  const sideR = sideL.clone();
  sideR.position.x = 8.2;
  g.add(sideL, sideR);

  // Center bay divider pillar
  const midPillar = new THREE.Mesh(new THREE.BoxGeometry(1.0, 5.4, 2.2), redMat);
  midPillar.position.set(0, 2.7, 3.8);
  g.add(midPillar);

  // Roof slab + red canopy fascia
  const roof = new THREE.Mesh(new THREE.BoxGeometry(19.0, 0.85, 13.6), wallMat);
  roof.position.set(0, 6.5, -0.5);
  roof.castShadow = true;
  const fascia = new THREE.Mesh(new THREE.BoxGeometry(19.2, 1.15, 0.45), redMat);
  fascia.position.set(0, 6.35, 6.3);
  g.add(roof, fascia);

  // Upper watchroom tinted glass strip
  const watchWin = new THREE.Mesh(new THREE.BoxGeometry(7.2, 1.4, 0.12), glassMat);
  watchWin.position.set(-4.2, 4.9, 5.2);
  g.add(watchWin);

  // Hose drying tower (classic Kerala Fire Station silhouette)
  const tower = new THREE.Mesh(new THREE.BoxGeometry(3.4, 11.5, 3.4), wallMat);
  tower.position.set(6.8, 5.75, -4.4);
  tower.castShadow = true;
  const towerBand = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.1, 3.6), redMat);
  towerBand.position.set(6.8, 10.6, -4.4);
  const towerCap = new THREE.Mesh(new THREE.BoxGeometry(3.9, 0.38, 3.9), darkMat);
  towerCap.position.set(6.8, 11.6, -4.4);
  g.add(tower, towerBand, towerCap);

  // Bilingual signboard (Malayalam + English)
  const tex = createSignTexture('fire_station', 'FIRE & RESCUE STATION', 'ഫയർ സ്റ്റേഷൻ · 101', '#991b1b', '#ffffff', '#fef08a');
  const sign = new THREE.Mesh(new THREE.PlaneGeometry(11.6, 1.55), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 6.35, 6.56);
  g.add(sign);

  // Parked Kerala Fire Force truck inside open left bay
  try {
    const truck = createFireTruck();
    truck.position.set(-4.0, 0.14, 0.2);
    g.add(truck);
  } catch {
    // Graceful isolation if truck fails to build
  }

  // Flagpole / beacon light outside entrance
  const lampPost = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 4.2, 8), darkMat);
  lampPost.position.set(-8.6, 2.1, 7.6);
  const redBeacon = new THREE.Mesh(new THREE.SphereGeometry(0.26, 8, 8), new THREE.MeshBasicMaterial({ color: 0xef4444 }));
  redBeacon.position.set(-8.6, 4.35, 7.6);
  g.add(lampPost, redBeacon);

  g.userData.landmarkType = 'fire-station';
  g.userData.label = 'Fire Station';
  g.userData.radius = 12;
  return g;
}
