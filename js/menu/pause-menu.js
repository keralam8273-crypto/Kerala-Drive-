// File: js/menu/pause-menu.js
export function createPauseMenu(callbacks) {
  const overlay = document.getElementById('pause-menu-overlay');
  const resumeBtn = document.getElementById('pause-resume-btn');
  const newBtn = document.getElementById('pause-new-btn');
  const diagBtn = document.getElementById('pause-diag-btn');
  const quitBtn = document.getElementById('pause-quit-btn');

  function show() {
    overlay?.classList.remove('hidden');
  }

  function hide() {
    overlay?.classList.add('hidden');
  }

  resumeBtn?.addEventListener('click', () => callbacks.onResume?.());
  newBtn?.addEventListener('click', () => callbacks.onNewGame?.());
  diagBtn?.addEventListener('click', () => callbacks.onDiagnostics?.());
  quitBtn?.addEventListener('click', () => callbacks.onQuit?.());

  return {
    show,
    hide,
    isVisible: () => overlay && !overlay.classList.contains('hidden'),
  };
}
