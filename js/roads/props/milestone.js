// File: js/roads/props/milestone.js
import * as THREE from 'three';
import { createSignTexture } from '../../core/procedural-loader.js';

export function buildMilestone(x, z, roadPreset, km) {
  const g = new THREE.Group();
  const tex = createSignTexture(
    `ms_${roadPreset.code}_${km}`,
    `${roadPreset.code}`,
    `${km} KM`,
    roadPreset.milestoneBg || '#facc15',
    roadPreset.milestoneFg || '#111827'
  );
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.88, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
  );
  base.position.set(x, 0.44, z);
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(0.62, 0.42, 0.25),
    new THREE.MeshBasicMaterial({ map: tex })
  );
  top.position.set(x, 0.85, z);
  g.add(base, top);
  return g;
}
