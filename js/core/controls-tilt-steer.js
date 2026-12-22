// File: js/core/controls-tilt-steer.js
// Optional mobile gyroscope tilt-to-steer (OFF by default) with gentle opposite camera horizon counter-roll
export function createTiltSteerControl() {
  let enabled = false;
  let listenerAttached = false;
  let rawGamma = 0;
  let steer = 0;
  let cameraRoll = 0;

  function onOrientation(e) {
    if (!enabled) return;
    // Account for screen orientation angle so tilt feels natural in portrait & landscape
    const orient = (window.screen?.orientation?.angle || window.orientation || 0) % 360;
    let tilt = 0;
    if (orient === 90) tilt = -(e.beta || 0);
    else if (orient === 270 || orient === -90) tilt = (e.beta || 0);
    else tilt = (e.gamma || 0);
    rawGamma = Math.max(-35, Math.min(35, tilt));
  }

  async function enable() {
    if (typeof window === 'undefined' || !('DeviceOrientationEvent' in window)) {
      return { ok: false, reason: 'Gyroscope not supported on this device.' };
    }
    try {
      if (typeof DeviceOrientationEvent.requestPermission === 'function') {
        const resp = await DeviceOrientationEvent.requestPermission();
        if (resp !== 'granted') {
          return { ok: false, reason: 'Motion permission denied.' };
        }
      }
    } catch {
      return { ok: false, reason: 'Could not request motion permission.' };
    }
    if (!listenerAttached) {
      window.addEventListener('deviceorientation', onOrientation, true);
      listenerAttached = true;
    }
    enabled = true;
    return { ok: true };
  }

  function disable() {
    enabled = false;
    rawGamma = 0;
    steer = 0;
    cameraRoll = 0;
  }

  function update(dt) {
    if (!enabled) {
      steer = 0;
      cameraRoll = 0;
      return { steer: 0, cameraRoll: 0 };
    }
    // Deadzone +/- 2.5 degrees for steady straight driving
    const dead = Math.abs(rawGamma) < 2.5 ? 0 : rawGamma - Math.sign(rawGamma) * 2.5;
    const targetSteer = Math.max(-1, Math.min(1, -dead / 24));
    const damp = 1 - Math.exp(-8.5 * dt);
    steer += (targetSteer - steer) * damp;
    // Gentle counter-roll opposite to phone tilt so horizon stays legible ONLY when Tilt-to-Steer is ON
    const targetRoll = (dead / 35) * 0.14;
    cameraRoll += (targetRoll - cameraRoll) * damp;
    return { steer, cameraRoll };
  }

  return {
    enable,
    disable,
    update,
    isEnabled: () => enabled,
    getSteer: () => steer,
    getCameraRoll: () => (enabled ? cameraRoll : 0),
  };
}
