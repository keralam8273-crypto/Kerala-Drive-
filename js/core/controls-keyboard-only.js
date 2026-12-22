// File: js/core/controls-keyboard-only.js
// Keyboard-Only / PC Mode — hides all on-screen steering and pedal controls for a clean screen
export function applyKeyboardOnlyMode(isKeyboardOnly, controlsRootEl) {
  if (controlsRootEl) {
    controlsRootEl.classList.toggle('hidden', !!isKeyboardOnly);
  }
  document.body.classList.toggle('mode-keyboard-only', !!isKeyboardOnly);
}
