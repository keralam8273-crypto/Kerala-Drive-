// File: js/buildings/airport.js
import * as THREE from 'three';
import { createSignTexture } from '../core/procedural-loader.js';
import { buildGiantIndianFlag } from '../roads/props/flags/flag-india-giant.js';

// Authentic Airport with ICAO Annex 14 / DGCA runway lighting standards
export function buildAirport() {
  const g = new THREE.Group();

  // Terminal building
  const termMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, roughness: 0.45, metalness: 0.3 });
  const term = new THREE.Mesh(new THREE.BoxGeometry(32, 10, 16), termMat);
  term.position.set(0, 5, 0);
  term.castShadow = true;
  g.add(term);

  const tex = createSignTexture('airport', 'INTERNATIONAL AIRPORT', 'വിമാനത്താവളം · ICAO', '#0f172a', '#fde047');
  const sign = new THREE.Mesh(new THREE.BoxGeometry(16, 2.2, 0.3), new THREE.MeshBasicMaterial({ map: tex }));
  sign.position.set(0, 8.6, 8.2);
  g.add(sign);

  // ATC Control Tower
  const tower = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 2.4, 24, 10), termMat);
  tower.position.set(19, 12, -2);
  const cab = new THREE.Mesh(
    new THREE.CylinderGeometry(3.4, 2.6, 3.2, 10),
    new THREE.MeshPhysicalMaterial({ color: 0x05070a, roughness: 0.1, metalness: 0.9 })
  );
  cab.position.set(19, 25.2, -2);
  g.add(tower, cab);

  // Parallel Runway with ICAO Annex 14 lighting
  const rwyLen = 110;
  const rwyW = 14;
  const rwy = new THREE.Mesh(
    new THREE.PlaneGeometry(rwyW, rwyLen),
    new THREE.MeshStandardMaterial({ color: 0x1f2428, roughness: 0.85 })
  );
  rwy.rotation.x = -Math.PI / 2;
  rwy.position.set(0, 0.12, -22);
  g.add(rwy);

  const whiteLight = new THREE.MeshBasicMaterial({ color: 0xf8fafc });
  const yellowLight = new THREE.MeshBasicMaterial({ color: 0xfacc15 });
  const redLight = new THREE.MeshBasicMaterial({ color: 0xef4444 });
  const greenLight = new THREE.MeshBasicMaterial({ color: 0x22c55e });
  const blueLight = new THREE.MeshBasicMaterial({ color: 0x3b82f6 });
  const bulbGeo = new THREE.SphereGeometry(0.28, 6, 6);

  for (let i = 0; i <= 10; i++) {
    const z = -22 - rwyLen / 2 + i * (rwyLen / 10);
    const ratio = i / 10; // 0 = threshold, 1 = runway end
    // Runway Edge: White -> Yellow (last 600m equivalent = ratio >= 0.7)
    const edgeMat = ratio >= 0.7 ? yellowLight : whiteLight;
    for (const sx of [-1, 1]) {
      const eL = new THREE.Mesh(bulbGeo, edgeMat);
      eL.position.set(sx * (rwyW / 2 + 0.4), 0.35, z);
      g.add(eL);
    }
    // Centreline: White -> Alternating Red/White (0.4..0.7) -> Red (last 0.8+)
    const cMat = ratio >= 0.8 ? redLight : ratio >= 0.5 && i % 2 === 0 ? redLight : whiteLight;
    const cL = new THREE.Mesh(bulbGeo, cMat);
    cL.position.set(0, 0.28, z);
    g.add(cL);
  }

  // Threshold (Green) & Runway End (Red) bars
  for (let tx = -5; tx <= 5; tx += 2) {
    const th = new THREE.Mesh(bulbGeo, greenLight);
    th.position.set(tx, 0.35, -22 - rwyLen / 2);
    const end = new THREE.Mesh(bulbGeo, redLight);
    end.position.set(tx, 0.35, -22 + rwyLen / 2);
    g.add(th, end);
  }

  // Taxiway Blue edges + Green centreline
  for (let i = 0; i < 6; i++) {
    const tz = -18 + i * 7;
    const b1 = new THREE.Mesh(bulbGeo, blueLight);
    b1.position.set(-10, 0.35, tz);
    const g1 = new THREE.Mesh(bulbGeo, greenLight);
    g1.position.set(-12, 0.28, tz);
    g.add(b1, g1);
  }

  // Parked static white aircraft silhouette
  const planeMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3, metalness: 0.35 });
  const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 15, 10), planeMat);
  fuselage.rotation.z = Math.PI / 2;
  fuselage.position.set(-22, 2.6, 4);
  const wings = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.3, 18), planeMat);
  wings.position.set(-22, 2.5, 4);
  g.add(fuselage, wings);

  // Monumental Indian National Flag outside airport
  g.add(buildGiantIndianFlag(-2, 16));

  g.userData.radius = 24;
  return g;
}
