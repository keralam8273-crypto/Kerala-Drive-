// File: js/core/keybindings.js
export const KEYBINDINGS = {
  throttle: ['ArrowUp', 'KeyW'],
  brake: ['ArrowDown', 'KeyS'],
  left: ['ArrowLeft', 'KeyA'],
  right: ['ArrowRight', 'KeyD'],
  handbrake: ['Space'],
  indicatorLeft: ['KeyQ'],
  indicatorRight: ['KeyE'],
  horn: ['KeyH'],
  wipers: ['KeyW'],
  lights: ['KeyL'],
  camera: ['KeyC'],
  phone: ['KeyP'],
  map: ['KeyM'],
  autoDrive: ['KeyT', 'KeyA'],
};

export function createKeybindHelpText() {
  return 'Arrows/WASD Drive · Space Brake · Q/E Ind · H Horn · W Wipers · L Lights · C Cam · A Auto · P Phone · M Map';
}
