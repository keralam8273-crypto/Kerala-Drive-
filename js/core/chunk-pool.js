// File: js/core/chunk-pool.js
// Manages active 3D road/terrain chunks with clean pooling & safe disposal (no leaked texture disposal)
export function createChunkPool(scene, chunkLength = 120) {
  const active = new Map();

  function disposeGroup(group) {
    group.traverse((obj) => {
      if (obj.geometry && !obj.userData?.sharedGeo) {
        obj.geometry.dispose();
      }
      if (obj.material && !obj.userData?.sharedMat) {
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material.dispose();
        }
      }
    });
    scene.remove(group);
  }

  function has(index) {
    return active.has(index);
  }

  function set(index, chunkData) {
    if (active.has(index)) {
      remove(index);
    }
    active.set(index, chunkData);
    scene.add(chunkData.group);
  }

  function remove(index) {
    const entry = active.get(index);
    if (!entry) return;
    disposeGroup(entry.group);
    active.delete(index);
  }

  function pruneOutside(centerIndex, behindCount = 1, aheadCount = 4) {
    for (const [idx] of active) {
      if (idx < centerIndex - behindCount || idx > centerIndex + aheadCount) {
        remove(idx);
      }
    }
  }

  function clearAll() {
    for (const idx of [...active.keys()]) {
      remove(idx);
    }
  }

  function getNearbyObstacles(z, range = 55) {
    const idx = Math.floor(z / chunkLength);
    const out = [];
    for (let i = idx - 1; i <= idx + 1; i++) {
      const entry = active.get(i);
      if (entry && entry.obstacles) {
        for (const obs of entry.obstacles) {
          if (Math.abs(obs.z - z) <= range) {
            out.push(obs);
          }
        }
      }
    }
    return out;
  }

  function getAllEntries() {
    return [...active.values()];
  }

  function getActiveCount() {
    return active.size;
  }

  return {
    chunkLength,
    has,
    set,
    remove,
    pruneOutside,
    clearAll,
    getNearbyObstacles,
    getAllEntries,
    getActiveCount,
  };
}
