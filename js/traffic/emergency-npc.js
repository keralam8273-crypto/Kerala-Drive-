// File: js/traffic/emergency-npc.js
// Animates occasional Ambulance and Police NPC roof strobe lights (zero extra SpotLights)
export function tagEmergencyStrobeMeshes(mesh) {
  const redMeshes = [];
  const blueMeshes = [];
  mesh.traverse((obj) => {
    if (!obj.isMesh || !obj.material || obj.position.y < 1.55) return;
    const hex = obj.material.color ? obj.material.color.getHex() : 0;
    if (hex === 0xef4444) redMeshes.push(obj);
    else if (hex === 0x3b82f6 || hex === 0x2563eb) blueMeshes.push(obj);
  });
  return { redMeshes, blueMeshes };
}

export function updateEmergencyNpcLights(npc, simTime) {
  if (!npc.isEmergency || !npc.strobeRefs) return;
  const flash = Math.floor(simTime * 7.5) % 2 === 0;
  const { redMeshes, blueMeshes } = npc.strobeRefs;

  for (let i = 0; i < redMeshes.length; i++) {
    redMeshes[i].material.color.setHex(flash ? 0xff2222 : 0x550c0c);
  }
  for (let i = 0; i < blueMeshes.length; i++) {
    blueMeshes[i].material.color.setHex(flash ? 0x0c2461 : 0x3b82f6);
  }
}
