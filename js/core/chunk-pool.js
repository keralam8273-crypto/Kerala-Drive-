// File: js/core/chunk-pool.js
// Full 2D radial chunk pool ("cx,cz") for true 360° open-world streaming with safe disposal
export function createChunkPool(scene, chunkLength = 120) {
  const active = new Map();

  function keyOf(ix, iz) {
    return `${ix},${iz}`;
  }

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

  function has(ix, iz = 0) {
    if (typeof ix === 'string') return active.has(ix);
    return active.has(keyOf(ix, iz));
  }

  function set(ix, izOrData, maybeData) {
    const isLegacy = maybeData === undefined;
    const key = isLegacy ? keyOf(0, ix) : keyOf(ix, izOrData);
    const chunkData = isLegacy ? izOrData : maybeData;
    if (active.has(key)) {
      remove(key);
    }
    active.set(key, { ...chunkData, key, ix: isLegacy ? 0 : ix, iz: isLegacy ? ix : izOrData });
    scene.add(chunkData.group);
  }

  function remove(keyOrIx, maybeIz) {
    const key = typeof keyOrIx === 'string' ? keyOrIx : (maybeIz === undefined ? keyOf(0, keyOrIx) : keyOf(keyOrIx, maybeIz));
    const entry = active.get(key);
    if (!entry) return;
    disposeGroup(entry.group);
    active.delete(key);
  }

  function pruneOutside2D(centerXIdx, centerZIdx, radiusX = 2, behindZ = 1, aheadZ = 2) {
    for (const [key, entry] of active) {
      if (
        entry.ix < centerXIdx - radiusX ||
        entry.ix > centerXIdx + radiusX ||
        entry.iz < centerZIdx - behindZ ||
        entry.iz > centerZIdx + aheadZ
      ) {
        remove(key);
      }
    }
  }

  // Backward-compatible 1D helper
  function pruneOutside(centerZIdx, behindCount = 1, aheadCount = 3) {
    pruneOutside2D(0, centerZIdx, 2, behindCount, aheadCount);
  }

  function clearAll() {
    for (const key of [...active.keys()]) {
      remove(key);
    }
  }

  function getNearbyObstacles(xOrZ, zOrRange, maybeRange) {
    const px = maybeRange === undefined ? 0 : xOrZ;
    const pz = maybeRange === undefined ? xOrZ : zOrRange;
    const range = maybeRange === undefined ? (zOrRange || 50) : maybeRange;
    const rSq = range * range;
    const out = [];
    for (const entry of active.values()) {
      const obsList = entry.obstacles;
      if (!obsList) continue;
      for (let i = 0; i < obsList.length; i++) {
        const obs = obsList[i];
        const dx = obs.x - px;
        const dz = obs.z - pz;
        if (dx * dx + dz * dz <= rSq) {
          out.push(obs);
        }
      }
    }
    return out;
  }

  function getNearbyPonds(x, z, range = 60) {
    const out = [];
    const rSq = range * range;
    for (const entry of active.values()) {
      const ponds = entry.ponds;
      if (!ponds) continue;
      for (let i = 0; i < ponds.length; i++) {
        const p = ponds[i];
        const dx = p.x - x;
        const dz = p.z - z;
        if (dx * dx + dz * dz <= rSq) out.push(p);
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
    keyOf,
    has,
    set,
    remove,
    pruneOutside,
    pruneOutside2D,
    clearAll,
    getNearbyObstacles,
    getNearbyPonds,
    getAllEntries,
    getActiveCount,
  };
}
