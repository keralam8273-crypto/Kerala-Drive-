// File: js/audio/audio-manager.js
// Central Web Audio manager (NO instrumental background music)
export function createAudioManager() {
  let ctx = null;
  let masterGain = null;
  let unlocked = false;

  const volumes = {
    engine: 0.45,
    rain: 0.35,
    wind: 0.3,
    waves: 0.35,
    humming: 0.0,
  };

  function unlock() {
    if (unlocked) return ctx;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    ctx = new AudioCtx();
    masterGain = ctx.createGain();
    masterGain.gain.value = 0.65;
    masterGain.connect(ctx.destination);
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    unlocked = true;
    return ctx;
  }

  let paused = false;

  function setVolume(channel, value) {
    volumes[channel] = Math.max(0, Math.min(1, Number(value) || 0));
  }

  function setPaused(shouldPause) {
    paused = !!shouldPause;
    if (masterGain && ctx) {
      const target = paused ? 0 : 0.65;
      masterGain.gain.setTargetAtTime(target, ctx.currentTime, 0.04);
    }
  }

  return {
    unlock,
    isUnlocked: () => unlocked && !!ctx,
    getContext: () => ctx,
    getMasterGain: () => masterGain,
    volumes,
    setVolume,
    setPaused,
    silence: () => setPaused(true),
    resume: () => setPaused(false),
    isPaused: () => paused,
  };
}
