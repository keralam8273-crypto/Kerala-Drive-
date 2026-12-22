// File: js/menu/state-manager.js
export const GAME_STATES = {
  MENU: 'MENU',
  PLAYING: 'PLAYING',
  PAUSED: 'PAUSED',
  ENDED: 'ENDED',
};

export function createStateManager(initial = GAME_STATES.MENU, onChange = null) {
  let state = initial;

  function setState(next) {
    if (state === next) return state;
    const prev = state;
    state = next;
    onChange?.(next, prev);
    return state;
  }

  return {
    getState: () => state,
    setState,
    isMenu: () => state === GAME_STATES.MENU || state === GAME_STATES.ENDED,
    isPlaying: () => state === GAME_STATES.PLAYING,
    isPaused: () => state === GAME_STATES.PAUSED,
  };
}
