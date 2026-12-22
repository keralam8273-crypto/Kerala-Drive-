// File: js/phone/app-history.js
// Tracks active smartphone app, back-navigation stack & recently opened app cards
export function createAppHistory(maxRecents = 8) {
  let active = null; // { id, title, icon }
  const stack = [];
  const recents = [];

  function push(entry) {
    if (!entry || !entry.id) return;
    if (active && active.id !== entry.id) {
      stack.push(active);
      if (stack.length > 16) stack.shift();
    }
    active = { id: entry.id, title: entry.title || entry.id, icon: entry.icon || '📱' };
    const idx = recents.findIndex((r) => r.id === entry.id);
    if (idx !== -1) recents.splice(idx, 1);
    recents.unshift(active);
    if (recents.length > maxRecents) recents.pop();
  }

  function pop() {
    if (stack.length === 0) {
      active = null;
      return null;
    }
    active = stack.pop();
    return active;
  }

  function clearActive() {
    active = null;
  }

  function removeRecent(id) {
    const idx = recents.findIndex((r) => r.id === id);
    if (idx !== -1) recents.splice(idx, 1);
    if (active && active.id === id) active = null;
  }

  return {
    push,
    pop,
    clearActive,
    removeRecent,
    getActive: () => active,
    getRecents: () => [...recents],
    hasStack: () => stack.length > 0,
  };
}
