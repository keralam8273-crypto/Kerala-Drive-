// File: js/core/controls-keyboard.js
export function createKeyboardControls(handlers) {
  const pressed = new Set();

  function onKeyDown(e) {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) {
      return;
    }
    const code = e.code;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(code)) {
      e.preventDefault();
    }
    const firstPress = !pressed.has(code);
    pressed.add(code);

    if (firstPress) {
      if (code === 'KeyQ') handlers.onIndicatorLeft?.();
      if (code === 'KeyE') handlers.onIndicatorRight?.();
      if (code === 'KeyH') handlers.onHornStart?.();
      if (code === 'KeyC') handlers.onCycleCamera?.();
      if (code === 'KeyP') handlers.onTogglePhone?.();
      if (code === 'KeyM') handlers.onToggleMap?.();
      if (code === 'KeyL') handlers.onToggleLights?.();
      if (code === 'KeyW' && e.shiftKey) handlers.onToggleWipers?.();
      if (code === 'KeyX') handlers.onToggleWipers?.();
      if (code === 'KeyA' && e.shiftKey) handlers.onCycleAutoDrive?.();
      if (code === 'KeyT') handlers.onCycleAutoDrive?.();
    }
  }

  function onKeyUp(e) {
    pressed.delete(e.code);
    if (e.code === 'KeyH') handlers.onHornStop?.();
  }

  window.addEventListener('keydown', onKeyDown);
  window.addEventListener('keyup', onKeyUp);

  return {
    getInput() {
      const throttle = pressed.has('ArrowUp') || pressed.has('KeyW') ? 1 : 0;
      const brake = pressed.has('ArrowDown') || pressed.has('KeyS') ? 1 : 0;
      const left = pressed.has('ArrowLeft') || pressed.has('KeyA') ? 1 : 0;
      const right = pressed.has('ArrowRight') || pressed.has('KeyD') ? 1 : 0;
      const handbrake = pressed.has('Space') ? 1 : 0;
      return { throttle, brake, steer: left - right, handbrake };
    },
    destroy() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    },
  };
}
