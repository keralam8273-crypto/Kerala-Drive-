// File: js/audio/crossing-bell.js
export function createCrossingBellAudio(audioManager) {
  let accum = 0;

  function update(active, dt) {
    if (!active || !audioManager.isUnlocked()) {
      accum = 0;
      return;
    }
    accum += dt;
    if (accum >= 0.48) {
      accum = 0;
      const ctx = audioManager.getContext();
      if (!ctx) return;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.value = 1480;
      gain.gain.setValueAtTime(0.09, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 0.34);
      osc.connect(gain);
      gain.connect(audioManager.getMasterGain());
      osc.start();
      osc.stop(ctx.currentTime + 0.36);
    }
  }

  return { update };
}
