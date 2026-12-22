// File: js/vehicles/mods/mod-rims.js
export const RIM_STYLES = [
  { id: 'alloy-silver', label: 'Alloy Silver', color: 0xcbd5e1, scale: 1.0 },
  { id: 'matte-black', label: 'Matte Black', color: 0x1e293b, scale: 1.02 },
  { id: 'bronze', label: 'Racing Bronze', color: 0xb45309, scale: 1.05 },
  { id: 'gold', label: 'Heritage Gold', color: 0xd97706, scale: 1.04 },
];

export function applyRimMod(vehicleGroup, styleId) {
  const style = RIM_STYLES.find((r) => r.id === styleId) || RIM_STYLES[0];
  vehicleGroup.traverse((obj) => {
    if (obj.userData?.rimMesh) {
      obj.userData.rimMesh.material.color.setHex(style.color);
      obj.scale.setScalar(style.scale);
    }
  });
}
