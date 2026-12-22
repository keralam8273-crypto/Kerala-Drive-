// File: js/audio/vocal-humming.js
// Optional vocal-only humming track synthesized via formant bandpass filters (NO instruments)
export function createVocalHumming(audioManager) {
  let osc = null;
  let gain = null;
  let active = false;
  let phase = 0;
  const notes = [220, 246.9, 261.6, 220, 196, 220]; // slow gentle unaccompanied vocal hum melody

  function ensureInit() {
    if (osc || !audioManager.isUnlocked()) return;
    const ctx = audioManager.getContext();
    osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.value = 220;

    // Gentle vocal-tract formant filters ("hmm / ooh")
    const f1 = ctx.createBiquadFilter();
    f1.type = 'bandpass';
    f1.frequency.value = 320;
    f1.Q.value = 4.2;

    const f2 = ctx.createBiquadFilter();
    f2.type = 'bandpass';
    f2.frequency.value = 780;
    f2.Q.value = 5.0;

    const merge = ctx.createGain();
    merge.gain.value = 0.55;

    gain = ctx.createGain();
    gain.gain.value = 0;

    osc.connect(f1);
    osc.connect(f2);
    f1.connect(merge);
    f2.connect(merge);
    merge.connect(gain);
    gain.connect(audioManager.getMasterGain());
    osc.start();
  }

  function update(dt) {
    const vol = audioManager.volumes.humming;
    if (vol <= 0.01) {
      if (gain && audioManager.isUnlocked()) {
        gain.gain.setTargetAtTime(0, audioManager.getContext().currentTime, 0.25);
      }
      active = false;
      return;
    }
    ensureInit();
    if (!osc || !gain) return;
    active = true;
    phase += dt * 0.28;
    const idx = Math.floor(phase) % notes.length;
    const vibrato = Math.sin(phase * 18) * 2.5;
    const ctx = audioManager.getContext();
    osc.frequency.setTargetAtTime(notes[idx] + vibrato, ctx.currentTime, 0.22);
    gain.gain.setTargetAtTime(vol * 0.14, ctx.currentTime, 0.3);
  }

  return { update, isActive: () => active };
}
