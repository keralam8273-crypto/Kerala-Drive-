// File: js/map/bookmark-pins.js
export function createBookmarkStore() {
  const pins = [
    { id: 'pin-start', label: 'Start Village', x: 0, z: 0, biomeId: 'kerala-village' },
  ];

  return {
    getAll: () => [...pins],
    add(label, x, z, biomeId) {
      const pin = { id: `pin_${Date.now()}`, label, x, z, biomeId };
      pins.push(pin);
      return pin;
    },
    remove(id) {
      const idx = pins.findIndex((p) => p.id === id);
      if (idx >= 0) pins.splice(idx, 1);
    },
  };
}
