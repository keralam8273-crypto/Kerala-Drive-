// File: js/sensors/sensor-beep-audio.js
export function createSensorBeepAudio(audioManager) {
  let accum = 0;

  function update(minDist, dt, active) {
    if (!active || minDist > 4.2 || !audioManager.isUnlocked()) {
      accum = 0;
      return;
    }
    const interval = minDist < 1.3 ? 0.14 : minDist < 2.6 ? 0.3 : 0.55;
    accum += dt;
    if (accum >= interval) {
      accum = 0;
      const ctx = audioManager.getContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = minDist < 1.3 ? 1380 : 1040;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(audioManager.getMasterGain());
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
    }
  }

  return { update };
}
