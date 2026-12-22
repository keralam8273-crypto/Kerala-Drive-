// File: js/audio/rain-sound.js
export function createRainSound(audioManager) {
  let gain = null;
  let started = false;

  function startLoop() {
    if (started || !audioManager.isUnlocked()) return;
    const ctx = audioManager.getContext();
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.6;
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;
    src.loop = true;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.value = 1800;
    filter.Q.value = 0.5;

    gain = ctx.createGain();
    gain.gain.value = 0;
    src.connect(filter);
    filter.connect(gain);
    gain.connect(audioManager.getMasterGain());
    src.start();
    started = true;
  }

  function update(intensity) {
    startLoop();
    if (!gain) return;
    const ctx = audioManager.getContext();
    gain.gain.setTargetAtTime(intensity * audioManager.volumes.rain * 0.16, ctx.currentTime, 0.25);
  }

  return { update };
}
