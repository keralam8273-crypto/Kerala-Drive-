// File: js/roads/props/milestone.js
import * as THREE from 'three';
import { createCenteredSignTexture } from './sign-texture.js';

export function buildMilestone(x, z, roadPreset, km) {
  const g = new THREE.Group();
  const tex = createCenteredSignTexture(
    `ms_${roadPreset.code}_${km}`,
    `${roadPreset.code}`,
    `${km} KM`,
    {
      width: 256,
      height: 170,
      bg: roadPreset.milestoneBg || '#facc15',
      fg: roadPreset.milestoneFg || '#111827',
    }
  );
  const base = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.88, 0.24),
    new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.85 })
  );
  base.position.set(x, 0.44, z);
  const top = new THREE.Mesh(
    new THREE.BoxGeometry(0.64, 0.44, 0.25),
    new THREE.MeshStandardMaterial({ color: roadPreset.milestoneBg || '#facc15', roughness: 0.6 })
  );
  top.position.set(x, 0.86, z);

  const labelMat = new THREE.MeshBasicMaterial({ map: tex });
  const front = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), labelMat);
  front.position.set(x, 0.86, z + 0.13);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), labelMat);
  back.position.set(x, 0.86, z - 0.13);
  back.rotation.y = Math.PI;
  g.add(base, top, front, back);
  return g;
}
