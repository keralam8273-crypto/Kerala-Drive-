// File: js/menu/start-screen.js
import { hasSavedState } from './save-state.js';

export function createStartScreen(callbacks) {
  const overlay = document.getElementById('start-menu-overlay');
  const resumeBtn = document.getElementById('start-resume-btn');
  const newBtn = document.getElementById('start-new-btn');
  const metaEl = document.getElementById('start-save-meta');

  function refreshSaveVisibility(forceHasSave = null) {
    const saved = forceHasSave !== null ? forceHasSave : hasSavedState();
    if (resumeBtn) {
      resumeBtn.classList.toggle('hidden', !saved);
    }
    if (metaEl) {
      metaEl.textContent = saved
        ? 'Saved Kerala journey found · Resume or start fresh anytime'
        : '16 biomes · 29 tinted vehicles · Smart left-hand AI traffic';
    }
  }

  function show(forceHasSave = null) {
    refreshSaveVisibility(forceHasSave);
    overlay?.classList.remove('hidden');
  }

  function hide() {
    overlay?.classList.add('hidden');
  }

  resumeBtn?.addEventListener('click', () => callbacks.onResumeSaved?.());
  newBtn?.addEventListener('click', () => {
    if (hasSavedState()) {
      callbacks.onConfirmNewGame?.();
    } else {
      callbacks.onStartNew?.();
    }
  });

  refreshSaveVisibility();

  return {
    show,
    hide,
    refreshSaveVisibility,
    isVisible: () => overlay && !overlay.classList.contains('hidden'),
  };
}
