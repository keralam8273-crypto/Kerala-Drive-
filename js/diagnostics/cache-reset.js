// File: js/diagnostics/cache-reset.js
export function resetGameCacheAndReload(renderer = null) {
  try {
    localStorage.clear();
  } catch {
    // ignore storage errors
  }
  try {
    sessionStorage.clear();
  } catch {
    // ignore
  }
  if (window.caches && typeof window.caches.keys === 'function') {
    window.caches.keys().then((keys) => Promise.all(keys.map((k) => window.caches.delete(k)))).catch(() => {});
  }
  if (renderer && typeof renderer.dispose === 'function') {
    try {
      renderer.forceContextLoss?.();
      renderer.dispose();
    } catch {
      // ignore
    }
  }
  window.location.reload();
}
